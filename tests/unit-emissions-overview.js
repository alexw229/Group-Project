const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { JSDOM } = require("jsdom");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "HTML", "countryinfo.html"), "utf8");
const script = fs.readFileSync(path.join(root, "js", "country-co2-chart.js"), "utf8");

async function loadOverview(history, chartAvailable = true, options = {}) {
	const dom = new JSDOM(html, { url: options.url || "https://example.test/countryinfo.html?code=gb", runScripts: "outside-only" });
	const { window } = dom;
	const errors = [];
	const warnings = [];
	let charts = 0;
	window.console.error = (...args) => errors.push(args);
	window.console.warn = (...args) => warnings.push(args);
	window.getCountry = async () => options.country || { countryName: "Test country" };
	window.getEmissionHistory = async () => history;
	window.getClimateRecord = (code, year) => options.ratings?.[year] || null;
	window.getMapImpactCategory = climate => climate?.rating || null;
	if (chartAvailable) window.Chart = function () { charts++; };
	window.eval(script);
	await new Promise(resolve => setImmediate(resolve));
	return { window, document: window.document, errors, warnings, charts };
}

test("checkboxes switch between metric-specific summaries and allow clearing", async () => {
	const { window, document, errors, charts } = await loadOverview([
		{ recordedYear: 2010, co2Total: 5, landUseCo2: -4, co2PerCapita: null },
		{ recordedYear: 2018, co2Total: 0, landUseCo2: null, co2PerCapita: null },
		{ recordedYear: 2024, co2Total: 4, landUseCo2: -2, co2PerCapita: 1 }
	]);
	const text = id => document.getElementById(id).textContent;
	const select = value => {
		const input = document.querySelector(`input[value="${value}"]`);
		input.checked = true;
		input.dispatchEvent(new window.Event("change", { bubbles: true }));
		return input;
	};

	assert.equal(charts, 3);
	assert.deepEqual(errors, []);
	assert.equal(text("emissions-overview-latest-value"), "4 million tonnes");
	assert.equal(document.getElementById("emissions-overview-latest").hidden, false);
	assert.equal(text("emissions-overview-lowest-value"), "0 million tonnes");
	assert.equal(text("emissions-overview-average-value"), "2 million tonnes");
	assert.equal(text("emissions-overview-average-period"), "2 available years (2018–2024)");
	select("landUseCo2");
	assert.equal(document.querySelectorAll("#emissions-overview-controls input:checked").length, 1);
	assert.equal(text("emissions-overview-lowest-value"), "-4 million tonnes");
	const perPerson = select("co2PerCapita");
	assert.equal(document.querySelectorAll("#emissions-overview-controls input:checked").length, 1);
	assert.equal(text("emissions-overview-latest-value"), "1 tonnes per person");
	perPerson.checked = false;
	perPerson.dispatchEvent(new window.Event("change", { bubbles: true }));
	assert.equal(document.getElementById("emissions-overview-data").hidden, true);
	assert.equal(document.getElementById("emissions-overview-latest").hidden, true);
	assert.equal(document.getElementById("emissions-overview-metric").hidden, true);
	assert.match(text("emissions-overview-message"), /Select an emissions overview/);
	window.close();
});

test("missing metrics are disabled and the overview works without Chart.js", async () => {
	const { window, document, errors } = await loadOverview([
		{ recordedYear: 2024, co2Total: null, landUseCo2: -1, co2PerCapita: null }
	], false);
	assert.equal(document.querySelector('input[value="co2Total"]').disabled, true);
	assert.equal(document.querySelector('input[value="landUseCo2"]').checked, true);
	assert.equal(document.querySelector('input[value="co2PerCapita"]').disabled, true);
	assert.equal(document.getElementById("emissions-overview-latest-value").textContent, "-1 million tonnes");
	assert.match(errors[0][0], /Chart.js did not load/);
	window.close();
});

test("no emissions data shows an unavailable message", async () => {
	const { window, document, errors, charts } = await loadOverview([]);
	assert.deepEqual(errors, []);
	assert.equal(charts, 0);
	assert.equal(document.getElementById("emissions-overview-controls").hidden, true);
	assert.match(document.getElementById("emissions-overview-message").textContent, /unavailable/);
	assert.equal(document.querySelectorAll(".chart-unavailable-message").length, 3);
	window.close();
});

test("map filter information uses the selected year's rating and emissions", async () => {
	const { window, document, errors } = await loadOverview([
		{ recordedYear: 2020, co2Total: 7, co2PerCapita: 2.5 },
		{ recordedYear: 2024, co2Total: 8, co2PerCapita: 4 }
	], true, {
		url: "https://example.test/countryinfo.html?code=gb&impact=bad&year=2020",
		country: { countryCode: "gb", countryName: "Test country", climate: { recorded_year: 2024, rating: "good", score: 90 } },
		ratings: { 2020: { recorded_year: 2020, rating: "bad", score: 12 } }
	});
	assert.deepEqual(errors, []);
	assert.match(document.querySelector(".map-impact-info").textContent, /Bad — 12\/100 \(2020\).*2\.5 tonnes of CO₂ per person in 2020/);
	assert.equal(document.querySelector('input[value="co2PerCapita"]').checked, true);
	window.close();
});

test("map filter handles missing year data without substituting the latest year", async () => {
	const country = { countryCode: "gb", countryName: "Test country", climate: { recorded_year: 2024, rating: "good", score: 90 } };
	const missingEmissions = await loadOverview([{ recordedYear: 2024, co2Total: 8, co2PerCapita: 4 }], true, {
		url: "https://example.test/countryinfo.html?code=gb&impact=bad&year=2020",
		country,
		ratings: { 2020: { recorded_year: 2020, rating: "bad", score: 12 } }
	});
	assert.match(missingEmissions.document.querySelector(".map-impact-info").textContent, /Emissions for the rating year are unavailable/);
	missingEmissions.window.close();

	const missingRating = await loadOverview([], true, {
		url: "https://example.test/countryinfo.html?code=gb&impact=good&year=2010",
		country
	});
	assert.equal(missingRating.document.querySelector(".map-impact-info"), null);
	assert.match(missingRating.warnings[0][0], /No climate rating is available/);
	missingRating.window.close();
});

test("older filtered links without a year still use the latest rating", async () => {
	const { window, document } = await loadOverview([{ recordedYear: 2024, co2PerCapita: 4 }], true, {
		url: "https://example.test/countryinfo.html?code=gb&impact=good",
		country: { countryCode: "gb", countryName: "Test country", climate: { recorded_year: 2024, rating: "good", score: 90 } }
	});
	assert.match(document.querySelector(".map-impact-info").textContent, /Good — 90\/100 \(2024\).*4 tonnes of CO₂ per person in 2024/);
	window.close();
});
