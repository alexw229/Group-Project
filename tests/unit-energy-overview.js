const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { JSDOM } = require("jsdom");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "HTML", "countryinfo.html"), "utf8");
const script = fs.readFileSync(path.join(root, "js", "country-energy-chart.js"), "utf8");

async function loadOverview(history) {
	const dom = new JSDOM(html, { url: "https://example.test/countryinfo.html?code=gb", runScripts: "outside-only" });
	const { window } = dom;
	const errors = [];
	window.console.error = (...args) => errors.push(args);
	window.getCountry = async () => ({ countryName: "Test country" });
	window.getEnergyHistory = async () => history;
	window.Chart = function () {};
	window.eval(script);
	await new Promise(resolve => setImmediate(resolve));
	return { window, document: window.document, errors };
}

test("energy options select their corresponding overviews", async () => {
	const { window, document, errors } = await loadOverview([
		{ recordedYear: 2024, primaryEnergy: 100, renewableShare: 25 }
	]);
	const primary = document.getElementById("energy-primary-toggle");
	const renewable = document.getElementById("energy-renewable-toggle");
	assert.deepEqual(errors, []);
	assert.equal(primary.checked, true);
	assert.equal(document.getElementById("energy-primary-overview").hidden, false);
	assert.equal(document.getElementById("energy-renewable-overview").hidden, true);
	assert.equal(document.getElementById("energy-primary-latest").hidden, false);
	assert.equal(document.getElementById("energy-renewable-latest").hidden, true);
	assert.equal(document.getElementById("energy-primary-heading").hidden, false);
	renewable.click();
	assert.equal(renewable.checked, true);
	assert.equal(document.getElementById("energy-primary-overview").hidden, true);
	assert.equal(document.getElementById("energy-renewable-overview").hidden, false);
	assert.equal(document.getElementById("energy-primary-latest").hidden, true);
	assert.equal(document.getElementById("energy-renewable-latest").hidden, false);
	assert.equal(document.getElementById("energy-primary-heading").hidden, true);
	assert.equal(document.getElementById("energy-renewable-heading").hidden, false);
	primary.click();
	assert.equal(document.getElementById("energy-primary-overview").hidden, false);
	assert.equal(document.getElementById("energy-renewable-overview").hidden, true);
	window.close();
});

test("unavailable options are disabled and the available metric is selected", async () => {
	for (const [primaryEnergy, renewableShare, selected, unavailable] of [
		[100, null, "primary", "renewable"],
		[null, 25, "renewable", "primary"]
	]) {
		const { window, document, errors } = await loadOverview([{ recordedYear: 2024, primaryEnergy, renewableShare }]);
		assert.deepEqual(errors, []);
		assert.equal(document.getElementById(`energy-${selected}-toggle`).checked, true);
		assert.equal(document.getElementById(`energy-${unavailable}-toggle`).disabled, true);
		assert.equal(document.getElementById(`energy-${selected}-overview`).hidden, false);
		assert.equal(document.getElementById(`energy-${unavailable}-overview`).hidden, true);
		assert.equal(document.getElementById(`energy-${selected}-latest`).hidden, false);
		assert.equal(document.getElementById(`energy-${unavailable}-latest`).hidden, true);
		window.close();
	}
});

test("no energy data hides the options and shows the unavailable message", async () => {
	const { window, document, errors } = await loadOverview([]);
	assert.deepEqual(errors, []);
	assert.equal(document.getElementById("energy-overview-controls").hidden, true);
	assert.equal(document.getElementById("energy-overview-unavailable").hidden, false);
	assert.equal(document.getElementById("energy-primary-heading").hidden, true);
	assert.equal(document.getElementById("energy-renewable-heading").hidden, true);
	assert.equal(document.getElementById("energy-primary-latest").hidden, true);
	assert.equal(document.getElementById("energy-renewable-latest").hidden, true);
	window.close();
});
