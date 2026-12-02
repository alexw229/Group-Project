const inputs = [...document.querySelectorAll(".comparison-country")];
const message = document.getElementById("comparison-message");
const chartContainer = document.getElementById("comparison-charts");
const addCountryButton = document.getElementById("comparison-add-country");
const resetButton = document.getElementById("comparison-reset");
const siteHeader = document.querySelector(".cf-header");
if (siteHeader) {
	const updateStickyHeaderHeight = () => {
		document.documentElement.style.setProperty(
			"--cf-header-height",
			`${siteHeader.getBoundingClientRect().height}px`
		);
	};
	updateStickyHeaderHeight();
	if ("ResizeObserver" in window) {
		new ResizeObserver(updateStickyHeaderHeight).observe(siteHeader);
	} else {
		window.addEventListener("resize", updateStickyHeaderHeight);
	}
}
// Fallback colours; the accessibility menu (js/a11y.js) supplies colour-blind-safe ones when chosen.
const COLORS = ["#16803c", "#2563eb", "#d97706", "#9333ea", "#dc2626", "#0891b2", "#854d0e", "#be185d"];
const seriesColor = index => (window.cfColors ? window.cfColors().series : COLORS)[index];
const PIE_START_YEAR = 1990;
const PIE_END_YEAR = 2024;
const PIE_YEAR_COUNT = PIE_END_YEAR - PIE_START_YEAR + 1;
const REST_OF_WORLD_COLOR = "#4caf32";
// Chart text is drawn on the canvas, not the page, so it is translated here (js/a11y.js language setting).
const chartLanguage = window.cfLanguage || { locale: "en-GB", translate: text => text };
const translateChartText = chartLanguage.translate;
let refreshVersion = 0;



const aboutSections = document.querySelectorAll("#VisualComparisonsPage .comparison-chart-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (aboutSections.length && !reduceMotion) {
    const revealSection = section => {
        section.classList.remove("is-reveal-pending");
        section.classList.add("is-revealed");
    };
	const unrevealsection = section => {
		section.classList.remove("is-revealed")
		section.classList.add("is-reveal-pending")
	};
    const revealTriggers = new Map();
    aboutSections.forEach(section => {
        section.classList.add("is-reveal-pending");
        revealTriggers.set(section, section);
    });
	let observer = null
    if ("IntersectionObserver" in window) {
         observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const section = revealTriggers.get(entry.target);
                if (section) revealSection(section);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        revealTriggers.forEach((section, trigger) => observer.observe(trigger));
    }

   const revealVisibleSections = () => {
    aboutSections.forEach(section => {
        const bounds = section.getBoundingClientRect();
        const centre = bounds.top + bounds.height / 2;   // the block's vertical centre point
        if (bounds.height > 0 && centre > 0 && centre < window.innerHeight) {
            revealSection(section);
        }
    });
};



	
	resetButton.addEventListener("click", () => {
        revealTriggers.forEach((section, trigger) => {
            unrevealsection(section);
            if (observer) observer.observe(trigger);
        });
    });
}















// One entry per chart: which canvas, what to label the y-axis, and where the data comes from.
const chartSettings = [
	{
		canvasId: "Mychart",
		yLabel: "Total CO₂ emissions (million tonnes)",
		getHistory: getEmissionHistory,
		key: "co2Total",
		tableId: "CO2ComparisonTable",
		averageDifferenceId: "CO2AverageDifference",
		unit: "million tonnes"
	},
	{
		canvasId: "PrimaryEnergyChart",
		yLabel: "Primary energy (TWh)",
		getHistory: getEnergyHistory,
		key: "primaryEnergy",
		tableId: "PrimaryEnergyComparisonTable",
		averageDifferenceId: "PrimaryEnergyAverageDifference",
		unit: "TWh"
	},
	{
		canvasId: "RenewableShareChart",
		yLabel: "Renewable energy share (%)",
		getHistory: getEnergyHistory,
		key: "renewableShare",
		tableId: "RenewableShareComparisonTable",
		averageDifferenceId: "RenewableShareAverageDifference",
		unit: "%"
	}
];

function createChart(canvas, yLabel) {
	return new Chart(canvas, {
		type: "line",
		data: { labels: [], datasets: [] },
		options: {
			responsive: true,
			maintainAspectRatio: false,
			locale: chartLanguage.locale,
			interaction: { mode: "index", intersect: false },
			plugins: {
				legend: { position: "bottom", rtl: chartLanguage.direction === "rtl" },
				tooltip: { rtl: chartLanguage.direction === "rtl" }
			},
			scales: {
				x: {
					title: { display: true, text: translateChartText("Year") },
					grid: { color: "rgba(105, 127, 158, 0.16)" },
					ticks: { maxTicksLimit: 12, maxRotation: 45, minRotation: 45 }
				},
				y: {
					title: { display: true, text: translateChartText(yLabel) },
					grid: { color: "rgba(105, 127, 158, 0.16)" }
				}
			}
		}
	});
}

function createPieChart(canvas, unit) {
	return new Chart(canvas, {
		type: "pie",
		data: {
			labels: [],
			datasets: [{
				data: [],
				backgroundColor: [],
				borderColor: "#ffffff",
				borderWidth: 2,
				cfColors: []
			}]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			locale: chartLanguage.locale,
			plugins: {
				legend: {
					position: "top",
					rtl: chartLanguage.direction === "rtl",
					labels: { boxWidth: 12, padding: 10 }
				},
				tooltip: {
					rtl: chartLanguage.direction === "rtl",
					callbacks: {
						// Numbers are written en-GB style here; translateChartText rewrites them for German.
						label: context => `${context.label}: ${translateChartText(`${Number(context.raw).toLocaleString("en-GB", { maximumFractionDigits: 2 })} ${unit}`)}`
					}
				}
			}
		}
	});
}

function averageValue(history, key, fixedPeriod = false) {
	const values = (history || [])
		.filter(record => record.recordedYear >= PIE_START_YEAR && record.recordedYear <= PIE_END_YEAR)
		.map(record => record[key])
		.filter(value => Number.isFinite(value));

	if (!values.length) return null;
	return values.reduce((total, value) => total + value, 0) / (fixedPeriod ? PIE_YEAR_COUNT : values.length);
}

async function getGlobalAverages(countries) {
	const yearlyTotals = new Map();
	for (let year = PIE_START_YEAR; year <= PIE_END_YEAR; year++) {
		yearlyTotals.set(year, { co2Total: 0, primaryEnergy: 0 });
	}

	const histories = await Promise.all(countries.map(async country => {
		const [emissions, energy] = await Promise.all([
			getEmissionHistory(country.countryCode),
			getEnergyHistory(country.countryCode)
		]);
		return { emissions, energy };
	}));

	histories.forEach(({ emissions, energy }) => {
		(emissions || []).forEach(record => {
			const totals = yearlyTotals.get(record.recordedYear);
			if (totals && Number.isFinite(record.co2Total)) totals.co2Total += record.co2Total;
		});
		(energy || []).forEach(record => {
			const totals = yearlyTotals.get(record.recordedYear);
			if (totals && Number.isFinite(record.primaryEnergy)) totals.primaryEnergy += record.primaryEnergy;
		});
	});

	const total = [...yearlyTotals.values()].reduce((sums, year) => ({
		co2Total: sums.co2Total + year.co2Total,
		primaryEnergy: sums.primaryEnergy + year.primaryEnergy
	}), { co2Total: 0, primaryEnergy: 0 });

	return {
		co2Total: total.co2Total / PIE_YEAR_COUNT,
		primaryEnergy: total.primaryEnergy / PIE_YEAR_COUNT
	};
}

function renderPieChart(chart, slices, unit, description, table) {
	const total = slices.reduce((sum, slice) => sum + slice.value, 0);
	const labels = slices.map(slice => {
		const share = total ? (slice.value / total) * 100 : 0;
		return `${translateChartText(slice.label)} (${translateChartText(`${share.toFixed(1)}%`)})`;
	});
	const body = table.querySelector("tbody");
	if (!body) throw new Error("Pie chart data table body is missing.");
	body.replaceChildren();
	slices.forEach(slice => {
		const row = document.createElement("tr");
		const countryCell = document.createElement("th");
		const valueCell = document.createElement("td");
		countryCell.scope = "row";
		countryCell.textContent = slice.label;
		valueCell.textContent = `${slice.value.toLocaleString("en-GB", { maximumFractionDigits: 2 })} ${unit}`;
		row.append(countryCell, valueCell);
		body.append(row);
	});

	const dataset = chart.data.datasets[0];
	chart.data.labels = labels;
	dataset.data = slices.map(slice => slice.value);
	dataset.backgroundColor = slices.map(slice => slice.color);
	dataset.cfColors = slices.map(slice => slice.cfColor || null);
	chart.canvas.setAttribute("aria-label", `${translateChartText(description)}: ${labels.join(", ") || translateChartText("no data available")}. ${translateChartText(`Values are in ${unit}.`)}`);
	chart.update();
}

async function updateAveragePie(chart, selected, { getHistory, key, globalAverage, unit, table }, version) {
	const histories = await Promise.all(selected.map(country => getHistory(country.countryCode)));
	if (version !== refreshVersion) return;

	const countrySlices = selected.map((country, index) => ({
		label: country.countryName,
		value: averageValue(histories[index] || [], key, true),
		color: seriesColor((country.colorIndex + 2) % COLORS.length),
		cfColor: `series${(country.colorIndex + 2) % COLORS.length}`
	})).filter(slice => slice.value != null && slice.value > 0);

	const selectedTotal = countrySlices.reduce((sum, slice) => sum + slice.value, 0);
	const restOfWorld = Math.max(0, globalAverage - selectedTotal);
	const slices = restOfWorld > 0
		? [{ label: "Rest of world", value: restOfWorld, color: REST_OF_WORLD_COLOR, cfColor: null }, ...countrySlices]
		: countrySlices;

	renderPieChart(chart, slices, unit, "Average global and selected-country totals from 1990 to 2024", table);
}

async function updateRenewablePie(chart, selected, table, version) {
	const histories = await Promise.all(selected.map(country => getEnergyHistory(country.countryCode)));
	if (version !== refreshVersion) return;

	const slices = selected.map((country, index) => ({
		label: country.countryName,
		value: averageValue(histories[index] || [], "renewableShare"),
		color: seriesColor((country.colorIndex + 2) % COLORS.length),
		cfColor: `series${(country.colorIndex + 2) % COLORS.length}`
	})).filter(slice => slice.value != null && slice.value > 0);

	renderPieChart(chart, slices, "% renewable share", "Average renewable energy shares from 1990 to 2024", table);
}

// Reads the input boxes and returns the valid countries plus any error messages.
function getSelection(countries) {
	const selected = [];
	const errors = [];

	inputs.forEach((input, index) => {
		if (input.parentElement.hidden) return;
		const name = input.value.trim().toLowerCase();
		if (!name) return;

		const country = countries.find(c => c.countryName.toLowerCase() === name);
		if (!country) {
			errors.push(`Choose a country from the suggestions for Country ${index + 1}.`);
		} else if (selected.some(s => s.countryCode === country.countryCode)) {
			errors.push(`${country.countryName} is already selected.`);
		} else {
			selected.push({ ...country, colorIndex: index });
		}
	});

	return { selected, errors };
}

async function updateChart(chart, { getHistory, key }, selected, version) {
	const histories = await Promise.all(selected.map(c => getHistory(c.countryCode)));
	if (version !== refreshVersion) return;

	// Shared list of years across all selected countries
	const years = [...new Set(histories.flat().map(r => r.recordedYear))].sort((a, b) => a - b);

	chart.data.labels = years;
	chart.data.datasets = selected.map((country, i) => {
		const valueByYear = new Map(histories[i].map(r => [r.recordedYear, r[key]]));
		return {
			label: country.countryName,
			data: years.map(year => valueByYear.get(year) ?? null), // null = gap in the line
			borderColor: seriesColor(country.colorIndex),
			backgroundColor: `${seriesColor(country.colorIndex)}1f`,
			pointBackgroundColor: seriesColor(country.colorIndex),
			pointBorderColor: "#ffffff",
			pointBorderWidth: 1,
			pointRadius: 2,
			pointHoverRadius: 4,
			fill: true,
			cfColor: `series${country.colorIndex}`, // lets the accessibility menu recolour this line
			tension: 0.2
		};
	});
	chart.update();

	return histories;
}

function updateMetricTable(settings, histories, selected) {
	const table = document.getElementById(settings.tableId);
	const averageDifference = document.getElementById(settings.averageDifferenceId);
	if (!table || !averageDifference) throw new Error(`Comparison table for "${settings.key}" is incomplete.`);

	const body = table.querySelector("tbody");
	if (!body) throw new Error(`Comparison table body for "${settings.key}" is missing.`);
	const averages = [];
	body.replaceChildren();

	selected.forEach((country, index) => {
		const values = (histories[index] || [])
			.map(record => record[settings.key])
			.filter(Number.isFinite);
		const row = document.createElement("tr");
		const nameCell = document.createElement("th");
		const valueCell = document.createElement("td");
		nameCell.scope = "row";
		nameCell.textContent = country.countryName;

		if (values.length) {
			const average = values.reduce((total, value) => total + value, 0) / values.length;
			averages.push(average);
			valueCell.textContent = `${average.toLocaleString("en-GB", { maximumFractionDigits: 2 })} ${settings.unit}`;
		} else {
			valueCell.textContent = "No data";
		}

		row.append(nameCell, valueCell);
		body.append(row);
	});

	if (averages.length < 2) {
		averageDifference.textContent = "—";
		return;
	}

	let totalDifference = 0;
	let comparisons = 0;
	for (let first = 0; first < averages.length; first++) {
		for (let second = first + 1; second < averages.length; second++) {
			totalDifference += Math.abs(averages[first] - averages[second]);
			comparisons++;
		}
	}
	const meanDifference = totalDifference / comparisons;
	averageDifference.textContent = `${meanDifference.toLocaleString("en-GB", { maximumFractionDigits: 2 })} ${settings.unit}`;
}

async function init() {
	const canvases = chartSettings.map(s => document.getElementById(s.canvasId));
	const comparisonTables = chartSettings.map(s => document.getElementById(s.tableId));
	const pieCanvases = [
		document.getElementById("AverageEmissionsPieChart"),
		document.getElementById("AverageEnergyPieChart"),
		document.getElementById("AverageRenewablePieChart")
	];
	const pieTables = [
		document.getElementById("AverageEmissionsPieChartTable"),
		document.getElementById("AverageEnergyPieChartTable"),
		document.getElementById("AverageRenewablePieChartTable")
	];
	if (!message || !chartContainer || !inputs.length || !addCountryButton || !resetButton ||
		canvases.some(c => !c) || comparisonTables.some(table => !table) ||
		pieCanvases.some(c => !c) || pieTables.some(table => !table)) return;

	try {
		if (typeof Chart === "undefined") throw new Error("The chart library did not load.");

		const countries = await getCountryList();
		const globalAverages = await getGlobalAverages(countries);
		const charts = chartSettings.map((s, i) => createChart(canvases[i], s.yLabel));
		const pieCharts = pieCanvases.map((canvas, index) => createPieChart(canvas, ["million tonnes", "TWh", "% renewable share"][index]));
		chartSettings.forEach((settings, index) => {
			const wrapper = canvases[index].closest(".visual-comparison-chart");
			const table = comparisonTables[index];
			const toggle = wrapper && wrapper.querySelector(".comparison-chart-view-toggle button");
			if (!wrapper || !toggle) throw new Error(`Chart view toggle for "${settings.key}" is missing.`);
			toggle.addEventListener("click", () => {
				const showTable = table.hidden;
				table.hidden = !showTable;
				toggle.setAttribute("aria-pressed", String(showTable));
				toggle.textContent = showTable ? "Hide data table" : "View data table";
			});
		});
		pieCanvases.forEach((canvas, index) => {
			const wrapper = canvas.closest(".visual-comparison-chart");
			const table = pieTables[index];
			const toggle = wrapper && wrapper.querySelector(".comparison-chart-view-toggle button");
			if (!wrapper || !toggle) throw new Error(`Pie chart view toggle ${index + 1} is missing.`);
			toggle.addEventListener("click", () => {
				const showTable = table.hidden;
				table.hidden = !showTable;
				toggle.setAttribute("aria-pressed", String(showTable));
				toggle.textContent = showTable ? "Hide data table" : "View data table";
			});
		});

		const sortedCountries = [...countries].sort((a, b) => a.countryName.localeCompare(b.countryName, window.cfLanguage?.locale));
		const countryMenus = inputs.map(input => {
			const menu = document.createElement("div");
			menu.id = `${input.id}-options`;
			menu.className = "cf-dropdown comparison-country-menu";
			menu.setAttribute("role", "listbox");
			menu.hidden = true;
			input.setAttribute("role", "combobox");
			input.setAttribute("aria-autocomplete", "list");
			input.setAttribute("aria-expanded", "false");
			input.setAttribute("aria-controls", menu.id);
			input.insertAdjacentElement("afterend", menu);

			return { input, menu, activeIndex: -1 };
		});

		function hideCountryMenu(state) {
			state.menu.hidden = true;
			state.input.setAttribute("aria-expanded", "false");
			state.input.removeAttribute("aria-activedescendant");
			state.activeIndex = -1;
		}

		function showCountryMenu(state) {
			state.menu.hidden = false;
			state.input.setAttribute("aria-expanded", "true");
		}

		function updateActiveOption(state) {
			const options = [...state.menu.querySelectorAll('[role="option"]')];
			options.forEach((option, index) => {
				const active = index === state.activeIndex;
				option.classList.toggle("is-active", active);
				option.setAttribute("aria-selected", String(active));
			});
			const activeOption = options[state.activeIndex];
			if (activeOption) {
				state.input.setAttribute("aria-activedescendant", activeOption.id);
				activeOption.scrollIntoView({ block: "nearest" });
			} else {
				state.input.removeAttribute("aria-activedescendant");
			}
		}

		function otherCountryNames(input) {
			return new Set(inputs
				.filter(other => other !== input && !other.parentElement.hidden)
				.map(other => other.value.trim().toLowerCase())
				.filter(Boolean));
		}

		function renderCountryMenu(state) {
			const query = state.input.value.trim().toLocaleLowerCase();
			const selectedNames = otherCountryNames(state.input);
			const matches = sortedCountries.filter(country =>
				(country.countryName.toLocaleLowerCase().includes(query) ||
					(country.capital || "").toLocaleLowerCase().includes(query)) &&
				!selectedNames.has(country.countryName.toLowerCase())
			);
			const heading = document.createElement("p");
			heading.className = "cf-dropdown-status";
			heading.setAttribute("aria-hidden", "true");
			heading.textContent = query
				? `${matches.length} matching countries`
				: `${matches.length} countries · A–Z`;
			state.menu.replaceChildren(heading);

			if (!matches.length) {
				const emptyMessage = document.createElement("p");
				emptyMessage.className = "cf-dropdown-status";
				emptyMessage.setAttribute("aria-hidden", "true");
				emptyMessage.textContent = "No matching countries.";
				state.menu.append(emptyMessage);
			}

			matches.forEach((country, optionIndex) => {
				const option = document.createElement("div");
				option.id = `${state.input.id}-option-${optionIndex}`;
				option.setAttribute("role", "option");
				option.setAttribute("aria-selected", "false");
				option.dataset.countryName = country.countryName;
				option.textContent = country.countryName;
				state.menu.append(option);
			});
			state.activeIndex = -1;
			state.input.removeAttribute("aria-activedescendant");
			showCountryMenu(state);
		}

		function chooseCountry(state, countryName) {
			state.input.value = countryName;
			state.input.dispatchEvent(new Event("input", { bubbles: true }));
			state.input.dispatchEvent(new Event("change", { bubbles: true }));
			hideCountryMenu(state);
		}

		function showSelectionStatus() {
			const { errors } = getSelection(countries);
			message.textContent = errors.length
				? errors.join(" ")
				: "Select up to eight countries to compare their emissions and energy.";
		}

		async function refresh() {
			const version = ++refreshVersion;
			const { selected, errors } = getSelection(countries);
			const showCharts = selected.some(country => country.colorIndex === 0);
			const wasHidden = chartContainer.hidden;
			chartContainer.hidden = !showCharts;
			if (showCharts && wasHidden) [...charts, ...pieCharts].forEach(chart => chart.resize());
			message.textContent = errors.length
				? errors.join(" ")
				: "Select up to eight countries to compare their emissions and energy.";
			if (errors.length) return;

			try {
				await Promise.all([
					...charts.map(async (chart, i) => {
						const histories = await updateChart(chart, chartSettings[i], selected, version);
						if (histories && version === refreshVersion) {
							updateMetricTable(chartSettings[i], histories, selected);
						}
					}),
					updateAveragePie(pieCharts[0], selected, {
						getHistory: getEmissionHistory,
						key: "co2Total",
						globalAverage: globalAverages.co2Total,
						unit: "million tonnes",
						table: pieTables[0]
					}, version),
					updateAveragePie(pieCharts[1], selected, {
						getHistory: getEnergyHistory,
						key: "primaryEnergy",
						globalAverage: globalAverages.primaryEnergy,
						unit: "TWh",
						table: pieTables[1]
					}, version),
					updateRenewablePie(pieCharts[2], selected, pieTables[2], version)
				]);
			} catch (error) {
				console.error("Couldn't update country comparisons:", error);
				if (version === refreshVersion) message.textContent = "Couldn't update the comparisons.";
			}
		}

		countryMenus.forEach(state => {
			state.input.addEventListener("focus", () => {
				countryMenus.forEach(other => {
					if (other !== state) hideCountryMenu(other);
				});
				renderCountryMenu(state);
			});
			state.input.addEventListener("input", () => {
				refreshVersion++;
				if (state.input === inputs[0]) chartContainer.hidden = true;
				renderCountryMenu(state);
				showSelectionStatus();
			});
			state.input.addEventListener("change", () => {
				const name = state.input.value.trim();
				if (name && otherCountryNames(state.input).has(name.toLowerCase())) {
					state.input.value = "";
					refresh();
					message.textContent = `${name} is already selected. ${message.textContent}`;
					return;
				}
				refresh();
			});
			state.input.addEventListener("keydown", event => {
				if (event.key === "ArrowDown" || event.key === "ArrowUp") {
					event.preventDefault();
					if (state.menu.hidden) renderCountryMenu(state);
					const options = state.menu.querySelectorAll('[role="option"]');
					if (!options.length) return;
					const direction = event.key === "ArrowDown" ? 1 : -1;
					state.activeIndex = state.activeIndex < 0
						? (direction > 0 ? 0 : options.length - 1)
						: (state.activeIndex + direction + options.length) % options.length;
					updateActiveOption(state);
				} else if (event.key === "Enter" && !state.menu.hidden && state.activeIndex >= 0) {
					event.preventDefault();
					const options = state.menu.querySelectorAll('[role="option"]');
					chooseCountry(state, options[state.activeIndex].dataset.countryName);
				} else if (event.key === "Escape" || event.key === "Tab") {
					hideCountryMenu(state);
				}
			});
			state.menu.addEventListener("mousedown", event => event.preventDefault());
			state.menu.addEventListener("click", event => {
				const option = event.target.closest('[role="option"]');
				if (option) chooseCountry(state, option.dataset.countryName);
			});
		});

		addCountryButton.disabled = false;
		resetButton.disabled = false;
		addCountryButton.addEventListener("click", () => {
			const next = inputs.find(input => input.parentElement.hidden);
			if (!next) return;
			next.parentElement.hidden = false;
			addCountryButton.disabled = !inputs.some(input => input.parentElement.hidden);
			next.focus();
		});
		resetButton.addEventListener("click", () => {
			inputs.forEach((input, index) => {
				input.value = "";
				input.parentElement.hidden = index !== 0;
			});
			countryMenus.forEach(hideCountryMenu);
			addCountryButton.disabled = false;
			refresh();

		});

		document.addEventListener("click", event => {
			if (!event.target.closest(".comparison-country-controls, .comparison-actions")) {
				countryMenus.forEach(hideCountryMenu);
			}
		});
	} catch (error) {
		console.error("Couldn't initialise country comparisons:", error);
		message.textContent = "The comparisons are unavailable.";
	}
}

init();