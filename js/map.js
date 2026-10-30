const mapObject = document.getElementById("world-map");
const tooltip = document.getElementById("tool-tip");
let mapInitializationStarted = false;

async function initializeMap() {
	if (mapInitializationStarted) return;
	const svgDocument = mapObject.contentDocument;
	if (!svgDocument?.querySelector("svg")) {
		console.error("Couldn't access the map SVG. Serve the project from a local web server.");
		return;
	}
	mapInitializationStarted = true;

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

			path.addEventListener("mouseenter", event => {
				showTooltip(event, country.countryName);
			});
			path.addEventListener("mousemove", moveTooltip);
			path.addEventListener("mouseleave", hideTooltip);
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
}

mapObject.addEventListener("load", initializeMap);
if (mapObject.contentDocument?.querySelector("svg")) initializeMap();

function showTooltip(event, countryName) {
	if (!tooltip) return;
	tooltip.textContent = countryName;
	tooltip.style.display = "block";
	moveTooltip(event);
}

function moveTooltip(event) {
	if (!tooltip) return;
	tooltip.style.left = `${event.clientX + 16}px`;
	tooltip.style.top = `${event.clientY + 16}px`;
}

function hideTooltip() {
	if (!tooltip) return;
	tooltip.style.display = "none";
}
