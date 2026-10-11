// Fills countryinfo.html with the country named in the URL, e.g. countryinfo.html?country=brazil
// Data comes from getCountry() in data.js; this file only handles displaying it.

async function showCountry() {
	const nameEl = document.getElementById("country-name");
	const detailsEl = document.getElementById("CountryInfo");
	const id = (new URLSearchParams(window.location.search).get("country") || "").toLowerCase();

	nameEl.textContent = "Loading…";
	detailsEl.hidden = true;

	try {
		const country = id ? await getCountry(id) : null;

		if (!country) {
			nameEl.textContent = "Country not found";
			return;
		}

		document.title = country.name;
		nameEl.textContent = country.name;
		document.getElementById("country-capital").textContent = country.capital;
		document.getElementById("country-climate").textContent = country.climate;
		detailsEl.hidden = false;
	} catch (error) {
		console.error(error);
		nameEl.textContent = "Couldn't load country info";
	}
}

showCountry();
