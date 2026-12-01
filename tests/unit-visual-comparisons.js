const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { JSDOM } = require("jsdom");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "HTML", "VisualComparisions.html"), "utf8");
const script = fs.readFileSync(path.join(root, "js", "VisualComparisons.js"), "utf8");

test("pie chart data tables show the same country metrics without averages", async () => {
	const dom = new JSDOM(html, {
		url: "https://example.test/VisualComparisions.html",
		runScripts: "outside-only"
	});
	const { window } = dom;
	const country = { countryCode: "tl", countryName: "Testland" };
	const emissions = [
		{ recordedYear: 1990, co2Total: 6 },
		{ recordedYear: 2024, co2Total: 8 }
	];
	const energy = [
		{ recordedYear: 1990, primaryEnergy: 30, renewableShare: 10 },
		{ recordedYear: 2024, primaryEnergy: 40, renewableShare: 30 }
	];
	const charts = new Map();
	window.matchMedia = () => ({ matches: true });
	window.getMappedCountries = async () => [country];
	window.getCountryList = async () => [country];
	window.getEmissionHistory = async () => emissions;
	window.getEnergyHistory = async () => energy;
	window.Chart = function (canvas, config) {
		this.canvas = canvas;
		this.data = config.data;
		this.update = () => {};
		this.resize = () => {};
		charts.set(canvas.id, this);
	};

	window.eval(script);
	for (let attempt = 0; attempt < 20 && charts.size < 6; attempt++) {
		await new Promise(resolve => window.setTimeout(resolve, 0));
	}
	const input = window.document.getElementById("comparison-country-1");
	input.value = country.countryName;
	input.dispatchEvent(new window.Event("change", { bubbles: true }));

	const tables = [
		{ id: "AverageEmissionsPieChartTable", value: "0.4 million tonnes", chart: "AverageEmissionsPieChart", metric: 0.4 },
		{ id: "AverageEnergyPieChartTable", value: "2 TWh", chart: "AverageEnergyPieChart", metric: 2 },
		{ id: "AverageRenewablePieChartTable", value: "20 % renewable share", chart: "AverageRenewablePieChart", metric: 20 }
	];
	for (let attempt = 0; attempt < 20; attempt++) {
		if (tables.every(({ id }) => window.document.querySelector(`#${id} tbody tr`))) break;
		await new Promise(resolve => window.setTimeout(resolve, 0));
	}

	for (const { id, value, chart, metric } of tables) {
		const table = window.document.getElementById(id);
		assert.equal(table.querySelectorAll("tbody tr").length, 1);
		assert.equal(table.querySelector("tbody th").textContent, country.countryName);
		assert.equal(table.querySelector("tbody td").textContent, value);
		assert.equal(table.querySelector("tfoot"), null);
		assert.equal(charts.get(chart).data.datasets[0].data[0], metric);
		const toggle = window.document.querySelector(`[aria-controls="${id}"]`);
		toggle.click();
		assert.equal(table.hidden, false);
		assert.equal(toggle.getAttribute("aria-pressed"), "true");
		assert.equal(toggle.textContent, "Hide data table");
		assert.equal(window.document.getElementById(chart).getAttribute("role"), "img");
	}

	window.close();
});
