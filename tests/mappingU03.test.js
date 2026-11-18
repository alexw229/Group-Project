global.document = { querySelectorAll: () => [], getElementById: () => null };
global.window = {};
require("../js/climate-data");
Object.assign(global, require("../js/data"));

const { updateChart } = require("../js/VisualComparisons");
const selected = [
	{ countryCode: "fr", countryName: "France", color: "#16803c" },
	{ countryCode: "na", countryName: "Namibia", color: "#2563eb" }
];
const {
	getCountry, getCountryList, getEmissionHistory, getEnergyHistory, getRankingYears, getRankings
} = require("../js/data");

const getUnsortedEmissionHistory = async code => (await getEmissionHistory(code)).reverse();

let expectedFrance;
let expectedNamibia;
let expectedYears;

describe("U03 Chart data mapping logic (updateChart, real data) using nambia and france", () => {
	const chart = { data: { labels: [], datasets: [] }, updateCalls: 0, update() { this.updateCalls++; } };

	beforeAll(async () => {
		await updateChart(chart, { getHistory: getUnsortedEmissionHistory, key: "co2Total" }, selected);
		expectedYears =  (await getEmissionHistory("US")).map(r => r.recordedYear).sort((a,b) => a-b);
         expectedFrance = (await getEmissionHistory("FR")).map(r => r.co2Total);
         expectedNamibia = (await getEmissionHistory("NA")).map(r => r.co2Total);
	});

	test("year labels are sorted oldest first, 1990 to 2024", () => {
		expect(chart.data.labels).toEqual(expectedYears);
	});

	test("one dataset per country, in selection order", () => {
		expect(chart.data.datasets.map(d => d.label)).toEqual(["France", "Namibia"]);
	});

	test("France chart values match the expected array", () => {
		expect(chart.data.datasets[0].data).toEqual(expectedFrance);
	});

	test("Namibia chart values match the expected array", () => {
		expect(chart.data.datasets[1].data).toEqual(expectedNamibia);
	});

	test("the missing measurement (Namibia 1990) stays null", () => {
		expect(chart.data.datasets[1].data[0]).toBeNull();
	});

	test("every dataset has one value per year", () => {
		chart.data.datasets.forEach(d => expect(d.data).toHaveLength(chart.data.labels.length));
	});

	test("each country keeps its own colour", () => {
		expect(chart.data.datasets[0].borderColor).toBe("#16803c");
		expect(chart.data.datasets[1].borderColor).toBe("#2563eb");
	});

	test("the chart is redrawn once", () => {
		expect(chart.updateCalls).toBe(1);
	});
});