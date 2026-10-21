/*
 * Country data layer.
 * The page only calls getCountry(countryCode). To switch to real API data,
 * replace the body of getCountry (and toCountry if needed); nothing else changes.
 *
 * countryCode = the lowercase country identifier used in the URL and SVG map,
 *               e.g. "br".
 * countryName = the text shown to the user, e.g. "Brazil".
 *
 * getCountry(countryCode) returns a Promise that resolves to:
 *   { countryCode: string, countryName: string, capital: string, climate: string }
 * or null when the country isn't found.
 *
 * getCountryList() returns a Promise that resolves to every country, for search:
 *   [{ countryCode: "br", countryName: "Brazil" }, ...]
 */

// MOCK DATA: to be replaced by API calls. Keyed by countryCode.
const mockCountries = {
	br: { countryName: "Brazil", capital: "Brasília", climate: "Mostly tropical; hot and humid, with a rainy season." },
	jp: { countryName: "Japan",  capital: "Tokyo",    climate: "Temperate with four seasons; humid summers, snowy north." },
	ca: { countryName: "Canada", capital: "Ottawa",   climate: "Varies widely; cold winters, warm summers in the south." }
};

// Converts a raw record (mock now, API response later) into the shape the page expects
function toCountry(countryCode, raw) {
	return { countryCode: countryCode, countryName: raw.countryName, capital: raw.capital, climate: raw.climate };
}

async function getCountry(countryCode) {
	const raw = mockCountries[countryCode];
	return raw ? toCountry(countryCode, raw) : null;

	/* API version will look roughly like:
	const response = await fetch(`https://example-api/countries/${encodeURIComponent(countryCode)}`);
	if (!response.ok) return null;
	return toCountry(countryCode, await response.json());
	*/
}

async function getCountryList() {
	return Object.keys(mockCountries).map(countryCode => ({
		countryCode: countryCode,
		countryName: mockCountries[countryCode].countryName
	}));

	/* API version will look roughly like:
	const response = await fetch("https://example-api/countries");
	if (!response.ok) return [];
	const rawList = await response.json();
	return rawList.map(raw => ({ countryCode: raw.code, countryName: raw.name }));
	*/
}
