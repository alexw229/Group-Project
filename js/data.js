/*
 * Country data layer.
 * The page only calls getCountry(id). To switch to real API data,
 * replace the body of getCountry (and toCountry if needed); nothing else changes.
 *
 * getCountry(id) returns a Promise that resolves to:
 *   { name: string, capital: string, climate: string }
 * or null when the country isn't found.
 */

// MOCK DATA: to be replaced by API calls
const mockCountries = {
	brazil: { name: "Brazil", capital: "Brasília", climate: "Mostly tropical; hot and humid, with a rainy season." },
	japan:  { name: "Japan",  capital: "Tokyo",    climate: "Temperate with four seasons; humid summers, snowy north." },
	canada: { name: "Canada", capital: "Ottawa",   climate: "Varies widely; cold winters, warm summers in the south." }
};

// Converts a raw record (mock now, API response later) into the shape the page expects
function toCountry(raw) {
	return { name: raw.name, capital: raw.capital, climate: raw.climate };
}

async function getCountry(id) {
	const raw = mockCountries[id];
	return raw ? toCountry(raw) : null;

	/* API version will look roughly like:
	const response = await fetch(`https://example-api/countries/${encodeURIComponent(id)}`);
	if (!response.ok) return null;
	return toCountry(await response.json());
	*/
}
