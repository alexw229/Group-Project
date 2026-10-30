const mapObject = document.getElementById("world-map");
const tooltip = document.getElementById("tool-tip");
const zoomInButton = document.getElementById("map-zoom-in");
const zoomOutButton = document.getElementById("map-zoom-out");

const initializedDocuments = new WeakSet();
const zoomedDocuments = new WeakSet();

function initializeMap() {
    if (!mapObject) return;

    const svgDocument = mapObject.contentDocument;
    const svg = svgDocument?.querySelector("svg");

    if (!svg) return;
    if (initializedDocuments.has(svgDocument)) return;

    initializedDocuments.add(svgDocument);

    // Add hover styling inside the SVG so it affects the countries. (Denver)
    const style = svgDocument.createElementNS(
        "http://www.w3.org/2000/svg",
        "style"
    );

    style.textContent = `
        path.map-country {
            cursor: pointer;
        }

        path.map-country:hover,
        path.map-country:focus {
            fill: #a8c77b;
            stroke: #000000;
            stroke-width: 2;
            vector-effect: non-scaling-stroke;
        }
    `;

    svg.appendChild(style);

    // Convert country codes such as "ca" into names such as "Canada".
    const countryNames = new Intl.DisplayNames(["en"], {
        type: "region"
    });

    const countries = svg.querySelectorAll("path[id]");

    countries.forEach(path => {
        // Ignore paths used for SVG definitions rather than countries.
        if (path.closest("defs, clipPath, mask, pattern, marker, symbol")) {
            return;
        }

        const code = path.id.toLowerCase();
        let countryName = path.getAttribute("name") || code.toUpperCase();

        // Most countries in this map use two-letter country codes.
        if (/^[a-z]{2}$/.test(code)) {
            countryName = countryNames.of(code.toUpperCase()) || countryName;
        }

        path.classList.add("map-country");
        path.setAttribute("tabindex", "0");
        path.setAttribute("role", "link");
        path.setAttribute(
            "aria-label",
            `${countryName}: open country information`
        );

        // A native SVG tooltip displays the name when the mouse rests here. (Denver)
        let title = path.querySelector("title");

        if (!title) {
            title = svgDocument.createElementNS(
                "http://www.w3.org/2000/svg",
                "title"
            );
            path.prepend(title);
        }

        title.textContent = countryName;

        // Open the selected country's information page. (Denver)
function openCountryInfo() {
    window.location.href =
        `countryinfo.html?code=${encodeURIComponent(code)}`;
}

path.addEventListener("click", openCountryInfo);

        // Allow keyboard users to select a country with Enter. (Denver)
        path.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                openCountryInfo();
            }
        });

    }); // Finish setting up each country. (Denver)
} // Finish the initializeMap function. (Denver)



// Set up links and zoom separately so zoom does not depend on the API response. (Denver)
function setupMap() {
	hideTooltip();
	prepareMapZoom();
	initializeMap();
}

if (mapObject) {
	mapObject.addEventListener("load", setupMap);

	if (mapObject.contentDocument?.querySelector("svg")) {
		setupMap();
	}
}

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

// Zoom only the country shapes; the background and page stay still. (Denver)
function prepareMapZoom() {
	if (!mapObject || !zoomInButton || !zoomOutButton) return;

	const svgDocument = mapObject.contentDocument;
	const svg = svgDocument?.documentElement;

	if (!svg || svg.localName !== "svg") return;
	if (zoomedDocuments.has(svgDocument)) return;

	const box = svg.viewBox.baseVal;

	// Use the SVG dimensions if it does not have a viewBox.
	const width = box.width || svg.width.baseVal.value;
	const height = box.height || svg.height.baseVal.value;

	if (!(width > 0 && height > 0)) return;

	const centreX = box.x + width / 2;
	const centreY = box.y + height / 2;

	const countries = svgDocument.createElementNS(
		"http://www.w3.org/2000/svg",
		"g"
	);
	countries.setAttribute("id", "zoom-countries");

	const paths = [...svg.querySelectorAll("path")].filter(
		path => !path.closest("defs, clipPath, mask, pattern, marker, symbol")
	);

	if (!paths.length) return;

	for (const path of paths) {
		countries.appendChild(path);
	}

	svg.appendChild(countries);
	svg.style.overflow = "hidden";
	zoomedDocuments.add(svgDocument);

	let zoom = 1;

	function updateZoom() {
		countries.setAttribute(
			"transform",
			`translate(${centreX} ${centreY}) scale(${zoom}) translate(${-centreX} ${-centreY})`
		);

		zoomInButton.disabled = zoom >= 3;
		zoomOutButton.disabled = zoom <= 1;

		hideTooltip();
	}

	zoomInButton.onclick = () => {
		zoom = Math.min(3, zoom + 0.25);
		updateZoom();
	};

	zoomOutButton.onclick = () => {
		zoom = Math.max(1, zoom - 0.25);
		updateZoom();
	};

	updateZoom();
}