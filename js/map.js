const mapCountries = {
	ca: { code: "ca", name: "Canada" },
	jp: { code: "jp", name: "Japan" },
	br: { code: "br", name: "Brazil" }
};

const mapObject = document.getElementById("world-map");


// loads all the paths for all the countries if the SVG document doesn't exist then it will prompt an error within the webpage console
mapObject.addEventListener("load", () => {
	const svgDocument = mapObject.contentDocument;
	if (!svgDocument) {
		console.error("Couldn't access the map SVG. Serve the project from a local web server.");
		return;
	}
// gets the ID and country up
	for (const [svgId, country] of Object.entries(mapCountries)) {
		const path = svgDocument.getElementById(svgId);
		if (!path) {
			console.error(`Map SVG is missing the "${svgId}" path for ${country.name}.`);
			continue;
		}

		path.setAttribute("tabindex", "0");
		path.setAttribute("role", "link");
		path.setAttribute("aria-label", `Open ${country.name} information`);
		path.style.cursor = "pointer";
	}

	function openCountry(event) {
		const path = event.target.closest("path");
		const country = path && mapCountries[path.id];
		if (!country) return;

		if (event.type === "keydown" && event.key !== "Enter") return;
		window.location.href = `countryinfo.html?code=${encodeURIComponent(country.code)}`;
	}

	svgDocument.addEventListener("click", openCountry);
	svgDocument.addEventListener("keydown", openCountry);
});