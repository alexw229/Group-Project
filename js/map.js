const mapObject = document.getElementById("world-map");

mapObject.addEventListener("load", async () => {
	const svgDocument = mapObject.contentDocument;
	if (!svgDocument) {
		console.error("Couldn't access the map SVG. Serve the project from a local web server.");
		return;
	}

	try {
		const countries = await getCountryList();
		const mapCountries = new Map(countries.map(country => [country.countryCode, country]));

		for (const [code, country] of mapCountries) {
			const path = svgDocument.getElementById(code);
			if (!path) continue;

			path.setAttribute("tabindex", "0");
			path.setAttribute("role", "link");
			path.setAttribute("aria-label", `Open ${country.countryName} information`);
			path.style.cursor = "pointer";
		}

		function openCountry(event) {
			const path = event.target.closest("path");
			const country = path && mapCountries.get(path.id);
			if (!country) return;

			if (event.type === "keydown" && event.key !== "Enter") return;
			window.location.href = `countryinfo.html?code=${encodeURIComponent(country.countryCode)}`;
		}

		svgDocument.addEventListener("click", openCountry);
		svgDocument.addEventListener("keydown", openCountry);
	} catch (error) {
		console.error("Couldn't load country data for the map:", error);
	}
});