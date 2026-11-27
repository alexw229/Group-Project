// Fills countryinfo.html with the country whose code is in the URL, e.g. countryinfo.html?code=br
// Data comes from getCountry() in data.js; this file only handles displaying it.

async function showCountry() {
	const nameEl = document.getElementById("country-name");
	const detailsHeadingEl = document.getElementById("country-details-heading");
	const fallbackHeading = document.querySelector(".country-heading");
	const flagEl = document.getElementById("country-flag");
	const detailsEl = document.getElementById("CountryInfo");
	const countryCode = (new URLSearchParams(window.location.search).get("code") || "").toLowerCase();
	const setText = (id, text) => {
		const element = document.getElementById(id);
		if (element) element.textContent = text;
	};

	nameEl.textContent = "Loading…";
	fallbackHeading.hidden = true;
	flagEl.hidden = true;
	detailsEl.hidden = true;

	try {
		const country = countryCode ? await getCountry(countryCode) : null;

		if (!country) {
			nameEl.textContent = "Country not found";
			fallbackHeading.hidden = false;
			return;
		}

		document.title = country.countryName;
		detailsHeadingEl.textContent = country.countryName;
		flagEl.hidden = false;
		flagEl.alt = `Flag of ${country.countryName}`;
		flagEl.onerror = () => {
			flagEl.hidden = true;
		};
		flagEl.src = `../assets/flags/${country.countryCode}.svg`;
		setText("country-capital", country.capital || "Not available");
		setText("country-region", country.region || "Not available");
		setText("country-population", country.population?.population == null
			? "Not available"
			: Number(country.population.population).toLocaleString("en-GB"));
		const energyHistory = await getEnergyHistory(countryCode);
		const yearSelect = document.getElementById("energy-year-select");
		const energySummary = document.getElementById("energy-summary");
		const energyDisclosure = document.getElementById("energy-year-disclosure");
		if (energyDisclosure) {
			energyDisclosure.addEventListener("toggle", () => {
				if (energyDisclosure.open) return;
				if (energySummary) energySummary.hidden = true;
				if (yearSelect) yearSelect.value = "";
				setText("energy-year", "Select a year to view energy data.");
			});
		}
		const energyRecords = (energyHistory || []).filter(record =>
			record.primaryEnergy != null || record.renewableShare != null
		);

		if (yearSelect && energyRecords.length) {
			const placeholder = document.createElement("option");
			placeholder.value = "";
			placeholder.textContent = "Select a year";
			placeholder.selected = true;
			const years = [...new Set(energyRecords
				.map(record => record.recordedYear)
			)].sort((a, b) => b - a);
			yearSelect.replaceChildren(placeholder, ...years.map(year => {
					const option = document.createElement("option");
					option.value = String(year);
					option.textContent = String(year);
					return option;
				}));
			yearSelect.value = "";

			yearSelect.addEventListener("change", () => {
				if (!yearSelect.value) {
					if (energySummary) energySummary.hidden = true;
					setText("energy-year", "Select a year to view energy data.");
					return;
				}

				const selectedYear = Number(yearSelect.value);
				const selectedRecord = energyRecords.find(record => record.recordedYear === selectedYear);
				if (!selectedRecord) return;

				setText("energy-year", `Energy data: ${selectedYear}`);
				if (energySummary) energySummary.hidden = false;
				setText("primary-energy", selectedRecord.primaryEnergy == null
					? "Not available"
					: `${selectedRecord.primaryEnergy} TWh`);
				setText("renewable-share", selectedRecord.renewableShare == null
					? "Not available"
					: `${selectedRecord.renewableShare}%`);
			});
		} else {
			setText("energy-year", "No energy data available");
		}

		const emissionHistory = await getEmissionHistory(countryCode);
		const emissionsYearSelect = document.getElementById("emissions-year-select");
		const emissionsSummary = document.getElementById("emissions-summary");
		const emissionsDisclosure = document.getElementById("emissions-year-disclosure");
		if (emissionsDisclosure) {
			emissionsDisclosure.addEventListener("toggle", () => {
				if (emissionsDisclosure.open) return;
				if (emissionsSummary) emissionsSummary.hidden = true;
				if (emissionsYearSelect) emissionsYearSelect.value = "";
				setText("emissions-year", "Select a year to view emissions data.");
			});
		}
		const emissionRecords = (emissionHistory || []).filter(record =>
			record.co2Total != null || record.landUseCo2 != null || record.co2PerCapita != null
		);

		if (emissionsYearSelect && emissionRecords.length) {
			const placeholder = document.createElement("option");
			placeholder.value = "";
			placeholder.textContent = "Select a year";
			placeholder.selected = true;
			const years = [...new Set(emissionRecords
				.map(record => record.recordedYear)
			)].sort((a, b) => b - a);
			emissionsYearSelect.replaceChildren(placeholder, ...years.map(year => {
					const option = document.createElement("option");
					option.value = String(year);
					option.textContent = String(year);
					return option;
				}));
			emissionsYearSelect.value = "";

			emissionsYearSelect.addEventListener("change", () => {
				if (!emissionsYearSelect.value) {
					if (emissionsSummary) emissionsSummary.hidden = true;
					setText("emissions-year", "Select a year to view emissions data.");
					return;
				}

				const selectedYear = Number(emissionsYearSelect.value);
				const selectedRecord = emissionRecords.find(record => record.recordedYear === selectedYear);
				if (!selectedRecord) return;

				setText("emissions-year", `Emissions data: ${selectedYear}`);
				if (emissionsSummary) emissionsSummary.hidden = false;
				setText("emissions-total", selectedRecord.co2Total == null
					? "Not available"
					: `${selectedRecord.co2Total} million tonnes`);
				setText("emissions-land-use", selectedRecord.landUseCo2 == null
					? "Not available"
					: `${selectedRecord.landUseCo2} million tonnes`);
				setText("emissions-per-capita", selectedRecord.co2PerCapita == null
					? "Not available"
					: `${selectedRecord.co2PerCapita} tonnes per person`);
			});
		} else {
			setText("emissions-year", "No emissions data available");
		}

		const temperatureHistory = await getTemperatureHistory(countryCode);
		const temperatureYearSelect = document.getElementById("temperature-year-select");
		const temperatureSummary = document.getElementById("temperature-summary");
		const temperatureDisclosure = document.getElementById("temperature-year-disclosure");
		if (temperatureDisclosure) {
			temperatureDisclosure.addEventListener("toggle", () => {
				if (temperatureDisclosure.open) return;
				if (temperatureSummary) temperatureSummary.hidden = true;
				if (temperatureYearSelect) temperatureYearSelect.value = "";
				setText("temperature-year", "Select a year to view temperature data.");
			});
		}
		const temperatureRecords = (temperatureHistory || []).filter(record =>
			record.temperatureAnomaly != null
		);

		if (temperatureYearSelect && temperatureRecords.length) {
			const placeholder = document.createElement("option");
			placeholder.value = "";
			placeholder.textContent = "Select a year";
			placeholder.selected = true;
			const years = [...new Set(temperatureRecords
				.map(record => record.recordedYear)
			)].sort((a, b) => b - a);
			temperatureYearSelect.replaceChildren(placeholder, ...years.map(year => {
				const option = document.createElement("option");
				option.value = String(year);
				option.textContent = String(year);
				return option;
			}));
			temperatureYearSelect.value = "";

			temperatureYearSelect.addEventListener("change", () => {
				if (!temperatureYearSelect.value) {
					if (temperatureSummary) temperatureSummary.hidden = true;
					setText("temperature-year", "Select a year to view temperature data.");
					return;
				}

				const selectedYear = Number(temperatureYearSelect.value);
				const selectedRecord = temperatureRecords.find(record => record.recordedYear === selectedYear);
				if (!selectedRecord) return;

				setText("temperature-year", `Temperature data: ${selectedYear}`);
				if (temperatureSummary) temperatureSummary.hidden = false;
				setText("temperature-anomaly", `${selectedRecord.temperatureAnomaly} °C`);
			});
		} else {
			setText("temperature-year", "No temperature data available");
		}
		detailsEl.hidden = false;
	} catch (error) {
		console.error(error);
		nameEl.textContent = "Couldn't load country info";
		fallbackHeading.hidden = false;
	}
}

showCountry();
