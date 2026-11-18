const inputs = [...document.querySelectorAll(".comparison-country")];
const message = document.getElementById("comparison-message");
const chartContainer = document.getElementById("comparison-charts");
const addCountryButton = document.getElementById("comparison-add-country");
const resetButton = document.getElementById("comparison-reset");
// Fallback colours; the accessibility menu (js/a11y.js) supplies colour-blind-safe ones when chosen.
const COLORS = ["#16803c", "#2563eb", "#d97706", "#9333ea", "#dc2626", "#0891b2", "#854d0e", "#be185d"];
const seriesColor = index => (window.cfColors ? window.cfColors().series : COLORS)[index];
let refreshVersion = 0;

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
			plugins: { legend: { position: "bottom" } },
			scales: {
				x: {
					title: { display: true, text: "Year" },
					grid: { color: "rgba(105, 127, 158, 0.16)" },
					ticks: { maxTicksLimit: 12, maxRotation: 45, minRotation: 45 }
				},
				y: {
					title: { display: true, text: yLabel },
					grid: { color: "rgba(105, 127, 158, 0.16)" }
				}
			}
		}
	});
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
	
}

async function init() {
	const canvases = chartSettings.map(s => document.getElementById(s.canvasId));
	if (!message || !chartContainer || !inputs.length || !addCountryButton || !resetButton || canvases.some(c => !c)) return;

	try {
		if (typeof Chart === "undefined") throw new Error("The chart library did not load.");

		const countries = await getMappedCountries();
		const charts = chartSettings.map((s, i) => createChart(canvases[i], s.yLabel));
		const defaultText = "Select up to eight countries to compare their emissions and energy.";
		message.textContent = defaultText;
		const sortedCountries = [...countries].sort((a, b) => a.countryName.localeCompare(b.countryName));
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
				country.countryName.toLocaleLowerCase().includes(query) &&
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
			message.textContent = errors.length ? errors.join(" ") : defaultText;
		}

		async function refresh() {
			const version = ++refreshVersion;
			const { selected, errors } = getSelection(countries);
			const showCharts = selected.some(country => country.colorIndex === 0);
			const wasHidden = chartContainer.hidden;
			chartContainer.hidden = !showCharts;
			if (showCharts && wasHidden) charts.forEach(chart => chart.resize());
			message.textContent = errors.length ? errors.join(" ") : defaultText;
			if (errors.length) return;

			try {
				await Promise.all(charts.map((chart, i) => updateChart(chart, chartSettings[i], selected, version)));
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
			if (!event.target.closest(".comparison-country-controls")) {
				countryMenus.forEach(hideCountryMenu);
			}
		});
	} catch (error) {
		console.error("Couldn't initialise country comparisons:", error);
		message.textContent = "The comparisons are unavailable.";
	}
}

init();