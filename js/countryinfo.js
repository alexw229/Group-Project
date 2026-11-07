// Fills countryinfo.html with the country whose code is in the URL, e.g. countryinfo.html?code=br
// Data comes from getCountry() in data.js; this file only handles displaying it.

async function showCountry() {
	const nameEl = document.getElementById("country-name");
	const flagEl = document.getElementById("country-flag");
	const detailsEl = document.getElementById("CountryInfo");
	const countryCode = (new URLSearchParams(window.location.search).get("code") || "").toLowerCase();
	const setText = (id, text) => {
		const element = document.getElementById(id);
		if (element) element.textContent = text;
	};

	nameEl.textContent = "Loading…";
	flagEl.hidden = true;
	detailsEl.hidden = true;

	try {
		const country = countryCode ? await getCountry(countryCode) : null;

		if (!country) {
			nameEl.textContent = "Country not found";
			return;
		}

		document.title = country.countryName;
		nameEl.textContent = country.countryName;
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
		setText("emissions-year", country.emission
			? `Latest emissions data: ${country.emission.recorded_year}`
			: "No emissions data available");
		setText("emissions-per-capita", country.emission?.co2_per_capita == null
			? "Not available"
			: `${country.emission.co2_per_capita} tonnes per person`);
		setText("emissions-total", country.emission?.co2_total == null
			? "Not available"
			: `${country.emission.co2_total} million tonnes`);
		setText("emissions-land-use", country.emission?.land_use_co2 == null
			? "Not available"
			: `${country.emission.land_use_co2} million tonnes`);

		setText("energy-year", country.energy
			? `Latest energy data: ${country.energy.recorded_year}`
			: "No energy data available");
		setText("primary-energy", country.energy?.primary_energy == null
			? "Not available"
			: `${country.energy.primary_energy} TWh`);
		setText("renewable-share", country.energy?.renewable_share == null
			? "Not available"
			: `${country.energy.renewable_share}%`);

		const energyHistory = await getEnergyHistory(countryCode);
		const yearSelect = document.getElementById("energy-year-select");
		const energyRecords = (energyHistory || []).filter(record =>
			record.primaryEnergy != null || record.renewableShare != null
		);

		if (yearSelect && energyRecords.length) {
			const latestRecord = energyRecords[energyRecords.length - 1];
			yearSelect.replaceChildren(...energyRecords
				.map(record => record.recordedYear)
				.filter((year, index, years) => years.indexOf(year) === index)
				.sort((a, b) => b - a)
				.map(year => {
					const option = document.createElement("option");
					option.value = String(year);
					option.textContent = String(year);
					return option;
				}));
			yearSelect.value = String(latestRecord.recordedYear);

			yearSelect.addEventListener("change", () => {
				const selectedYear = Number(yearSelect.value);
				const selectedRecord = energyRecords.find(record => record.recordedYear === selectedYear);
				if (!selectedRecord) return;

				setText("energy-year", `Energy data: ${selectedYear}`);
				setText("primary-energy", selectedRecord.primaryEnergy == null
					? "Not available"
					: `${selectedRecord.primaryEnergy} TWh`);
				setText("renewable-share", selectedRecord.renewableShare == null
					? "Not available"
					: `${selectedRecord.renewableShare}%`);
			});
		}

		const emissionHistory = await getEmissionHistory(countryCode);
		const emissionsYearSelect = document.getElementById("emissions-year-select");
		const emissionRecords = (emissionHistory || []).filter(record =>
			record.co2Total != null || record.landUseCo2 != null || record.co2PerCapita != null
		);

		if (emissionsYearSelect && emissionRecords.length) {
			const latestRecord = emissionRecords[emissionRecords.length - 1];
			emissionsYearSelect.replaceChildren(...emissionRecords
				.map(record => record.recordedYear)
				.filter((year, index, years) => years.indexOf(year) === index)
				.sort((a, b) => b - a)
				.map(year => {
					const option = document.createElement("option");
					option.value = String(year);
					option.textContent = String(year);
					return option;
				}));
			emissionsYearSelect.value = String(latestRecord.recordedYear);

			emissionsYearSelect.addEventListener("change", () => {
				const selectedYear = Number(emissionsYearSelect.value);
				const selectedRecord = emissionRecords.find(record => record.recordedYear === selectedYear);
				if (!selectedRecord) return;

				setText("emissions-year", `Emissions data: ${selectedYear}`);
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
		}
		detailsEl.hidden = false;
	} catch (error) {
		console.error(error);
		nameEl.textContent = "Couldn't load country info";
	}
}

showCountry();
