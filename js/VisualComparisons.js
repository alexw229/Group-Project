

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

		const countries = await getMappedCountries();
		const charts = chartSettings.map((s, i) => createChart(canvases[i], s.yLabel));
		const defaultText = "Select up to four countries to compare their emissions and energy.";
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

		function renderCountryMenu(state) {
			const query = state.input.value.trim().toLocaleLowerCase();
			const matches = sortedCountries.filter(country =>
				country.countryName.toLocaleLowerCase().includes(query)
			);
			const heading = document.createElement("p");
			heading.className = "cf-dropdown-status";
			heading.setAttribute("aria-hidden", "true");
			heading.textContent = query
				? `${matches.length} matching countries`
				: `${sortedCountries.length} countries · A–Z`;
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

		countryMenus.forEach(state => {
			state.input.addEventListener("focus", () => {
				countryMenus.forEach(other => {
					if (other !== state) hideCountryMenu(other);
				});
				renderCountryMenu(state);
			});
			state.input.addEventListener("input", () => {
				renderCountryMenu(state);
				showSelectionStatus();
			});
			state.input.addEventListener("change", refresh);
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

		document.addEventListener("click", event => {
			if (!event.target.closest(".comparison-country-controls")) {
				countryMenus.forEach(hideCountryMenu);
			}
		});
	} catch (error) {
		console.error("Couldn't initialise country comparisons:", error);
		message.textContent = "The comparisons are unavailable.";
	}
	for (const c of ["BR", "CA", "JP"]) {
  const e = (await getEmissionHistory(c)).find(r => r.recordedYear === 2020);
  const n = (await getEnergyHistory(c)).find(r => r.recordedYear === 2020);
  
  console.log(c,"2020");
  console.log("co2_total",e.co2Total)
  console.log("primal energy",n.primaryEnergy);
  console.log("renewable share",n.renewableShare);
}
}
init();
if (typeof module !== "undefined") {
  module.exports = { updateChart};
}


