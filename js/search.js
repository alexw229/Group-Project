// Header search: type a country name to go to its info page (countryinfo.html?code=XXX).
// Country names come from getCountryList() in data.js; this file never touches the data directly.

const searchForm = document.querySelector('form[role="search"]');
const searchInput = document.getElementById("site-search");
const searchMessage = document.getElementById("search-message");
const suggestionList = document.getElementById("country-suggestions");

// Lower-case and trim so "  BRAZIL " matches "Brazil"
function normalise(text) {
	return text.trim().toLowerCase();
}

// Fill the dropdown suggestions shown while typing
async function loadSuggestions() {
	try {
		const countries = await getCountryList();
		for (const country of countries) {
			const option = document.createElement("option");
			option.value = country.countryName;
			suggestionList.appendChild(option);
		}
	} catch (error) {
		console.error("Couldn't load country search suggestions:", error);
		searchMessage.textContent = "Country search is unavailable.";
	}
}

searchForm.addEventListener("submit", async (event) => {
	event.preventDefault(); // stop the form reloading the page

	const searchText = normalise(searchInput.value);
	if (!searchText) return;

	try {
		const countries = await getCountryList();
		const match = countries.find(country => normalise(country.countryName) === searchText);

		if (match) {
			window.location.href = "countryinfo.html?code=" + encodeURIComponent(match.countryCode);
		} else {
			searchMessage.textContent = `No country called "${searchInput.value.trim()}"`;
		}
	} catch (error) {
		console.error("Couldn't search countries:", error);
		searchMessage.textContent = "Country search is unavailable.";
	}
});

// Clear the "no country" message as soon as they start typing again
searchInput.addEventListener("input", () => {
	searchMessage.textContent = "";
});

loadSuggestions();
