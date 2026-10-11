// Fills countryinfo.html with the country whose code is in the URL, e.g. countryinfo.html?code=BRA
// Data comes from getCountry() in data.js; this file only handles displaying it.

async function showCountry() {
	const nameEl = document.getElementById("country-name");
	const detailsEl = document.getElementById("CountryInfo");
	const countryCode = (new URLSearchParams(window.location.search).get("code") || "").toUpperCase();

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
		document.getElementById("country-capital").textContent = country.capital;
		document.getElementById("country-climate").textContent = country.climate;
		detailsEl.hidden = false;
	} catch (error) {
		console.error(error);
		nameEl.textContent = "Couldn't load country info";
	}
}

showCountry();
