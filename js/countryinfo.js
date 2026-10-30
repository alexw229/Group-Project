// Fills countryinfo.html with the country whose code is in the URL, e.g. countryinfo.html?code=br
// Data comes from getCountry() in data.js; this file only handles displaying it.

async function showCountry() {
	const nameEl = document.getElementById("country-name");
	const detailsEl = document.getElementById("CountryInfo");
	const countryCode = (new URLSearchParams(window.location.search).get("code") || "").toLowerCase();

	nameEl.textContent = "Loading…";
	detailsEl.hidden = true;

	try {
		const country = countryCode ? await getCountry(countryCode) : null;

		if (!country) {
			nameEl.textContent = "Country not found";
			return;
		}

		document.title = country.countryName;
		nameEl.textContent = country.countryName;
		document.getElementById("country-capital").textContent = country.capital || "Not available";
		document.getElementById("country-region").textContent = country.region || "Not available";
		document.getElementById("country-climate").textContent = country.climate
			? `${country.climate.rating} — score ${country.climate.score}/100`
			: "Not available";
		document.getElementById("climate-year").textContent = country.climate
			? `Latest climate rating: ${country.climate.recorded_year}`
			: "No climate rating available";

		document.getElementById("emissions-year").textContent = country.emission
			? `Latest emissions data: ${country.emission.recorded_year}`
			: "No emissions data available";
		document.getElementById("emissions-per-capita").textContent = country.emission?.co2_per_capita == null
			? "Not available"
			: `${country.emission.co2_per_capita} tonnes per person`;
		document.getElementById("emissions-total").textContent = country.emission?.co2_total == null
			? "Not available"
			: `${country.emission.co2_total} million tonnes`;
		document.getElementById("emissions-land-use").textContent = country.emission?.land_use_co2 == null
			? "Not available"
			: `${country.emission.land_use_co2} million tonnes`;

		document.getElementById("energy-year").textContent = country.energy
			? `Latest energy data: ${country.energy.recorded_year}`
			: "No energy data available";
		document.getElementById("primary-energy").textContent = country.energy?.primary_energy == null
			? "Not available"
			: `${country.energy.primary_energy} TWh`;
		document.getElementById("renewable-share").textContent = country.energy?.renewable_share == null
			? "Not available"
			: `${country.energy.renewable_share}%`;
		detailsEl.hidden = false;
	} catch (error) {
		console.error(error);
		nameEl.textContent = "Couldn't load country info";
	}
}

showCountry();
