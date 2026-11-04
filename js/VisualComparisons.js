const inputs = [...document.querySelectorAll(".comparison-country")];
const message = document.getElementById("comparison-message");
const COLORS = ["#16803c", "#2563eb", "#d97706", "#9333ea"];

// One entry per chart: which canvas, what to label the y-axis, and where the data comes from.
const chartSettings = [
	{ canvasId: "Mychart", yLabel: "Total CO₂ emissions (million tonnes)", getHistory: getEmissionHistory, key: "co2Total" },
	{ canvasId: "PrimaryEnergyChart", yLabel: "Primary energy (TWh)", getHistory: getEnergyHistory, key: "primaryEnergy" },
	{ canvasId: "RenewableShareChart", yLabel: "Renewable energy share (%)", getHistory: getEnergyHistory, key: "renewableShare" }
];

function createChart(canvas, yLabel) {
	return new Chart(canvas, {
		type: "line",
		data: { labels: [], datasets: [] },
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: { mode: "index", intersect: false },
			scales: {
				x: { title: { display: true, text: "Year" } },
				y: { title: { display: true, text: yLabel } }
			}
		}
	});
}

// Reads the input boxes and returns the valid countries plus any error messages.
function getSelection(countries) {
	const selected = [];
	const errors = [];

	inputs.forEach((input, index) => {
		const name = input.value.trim().toLowerCase();
		if (!name) return;

		const country = countries.find(c => c.countryName.toLowerCase() === name);
		if (!country) {
			errors.push(`Choose a country from the suggestions for Country ${index + 1}.`);
		} else if (selected.some(s => s.countryCode === country.countryCode)) {
			errors.push(`${country.countryName} is already selected.`);
		} else {
			selected.push({ ...country, color: COLORS[index] });
		}
	});

	return { selected, errors };
}

async function updateChart(chart, { getHistory, key }, selected) {
	const histories = await Promise.all(selected.map(c => getHistory(c.countryCode)));

	// Shared list of years across all selected countries
	const years = [...new Set(histories.flat().map(r => r.recordedYear))].sort((a, b) => a - b);

	chart.data.labels = years;
	chart.data.datasets = selected.map((country, i) => {
		const valueByYear = new Map(histories[i].map(r => [r.recordedYear, r[key]]));
		return {
			label: country.countryName,
			data: years.map(year => valueByYear.get(year) ?? null), // null = gap in the line
			borderColor: country.color,
			backgroundColor: country.color,
			tension: 0.2
		};
	});
	chart.update();
}

async function init() {
	const canvases = chartSettings.map(s => document.getElementById(s.canvasId));
	if (!message || !inputs.length || canvases.some(c => !c)) return;

	try {
		if (typeof Chart === "undefined") throw new Error("The chart library did not load.");

		const countries = await getCountryList();
		const charts = chartSettings.map((s, i) => createChart(canvases[i], s.yLabel));
		const defaultText = "Select up to four countries to compare their emissions and energy.";
		message.textContent = defaultText;

		function showSelectionStatus() {
			const { errors } = getSelection(countries);
			message.textContent = errors.length ? errors.join(" ") : defaultText;
		}

		async function refresh() {
			const { selected, errors } = getSelection(countries);
			message.textContent = errors.length ? errors.join(" ") : defaultText;
			if (errors.length) return;

			try {
				await Promise.all(charts.map((chart, i) => updateChart(chart, chartSettings[i], selected)));
			} catch (error) {
				console.error("Couldn't update country comparisons:", error);
				message.textContent = "Couldn't update the comparisons.";
			}
		}

		inputs.forEach(input => {
			input.addEventListener("input", showSelectionStatus);
			input.addEventListener("change", refresh);
		});
	} catch (error) {
		console.error("Couldn't initialise country comparisons:", error);
		message.textContent = "The comparisons are unavailable.";
	}
}

init();