const mapCountries = {
	ca: { code: "ca", name: "Canada" },
	jp: { code: "jp", name: "Japan" },
	br: { code: "br", name: "Brazil" }
};

const mapObject = document.getElementById("world-map");
const tooltip = document.getElementById("tool-tip");


// loads all the paths for all the countries if the SVG document doesn't exist then it will prompt an error within the webpage console
mapObject.addEventListener("load", () => {
	const svgDocument = mapObject.contentDocument;
	if (!svgDocument) {
		console.error("Couldn't access the map SVG. Serve the project from a local web server.");
		return;

    // 3. Append that style element into the SVG's root <svg> tag
    svgDoc.querySelector("svg").appendChild(styleElement);
	}
	// gets the ID and country from all paths and a saftey handler 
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

		path.addEventListener('mouseenter', (event) => {
			showTooltip(event,country.name);
		});


		path.addEventListener('mousemove', (event) => {
			moveTooltip(event);
		});


		// 3. When mouse leaves a trigger point the tooltip displaying the  specific country name will hide telling user that they're no longer in that country
		path.addEventListener('mouseleave', () => {
			hideTooltip();
		});

		// 4. once a country is clicked the id will be passed through the parameter (which will be used to match to mockdata id to grab data) to country click functon
		path.addEventListener('click', () => {
			onCountryClick(country);
		});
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

// this function will show a tool-tip that helps the user identify what country they're hovering over
function showTooltip(event, countryName) {
	if (!tooltip) return;
	tooltip.innerHTML = `<h3>${countryName}</h3>`;
	tooltip.style.display = 'block';
	moveTooltip(event);
}


// this function is designed to move the tool tip up with the cursor to the left of the map going up and down everytome the cursor higher up the map it has saftey hdanler if stement to prevent backend crash
function moveTooltip(event) {
    if (!tooltip) return;

    // Get the position of the map <object> on the main page
    const rect = mapObject.getBoundingClientRect();

    // Add the object's screen position + page scroll + event coordinates inside the SVG
    const x = rect.left + window.scrollX + event.clientX + 20;
    const y = rect.top + window.scrollY + event.clientY + 20;

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
}


//  fucntion to hide tool tip by setting it's display to none and if saftey handler
function hideTooltip() {
	if (!tooltip) return;
	tooltip.style.display = 'none';
}

