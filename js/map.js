// Wait until the page is ready before setting up the map.
function startMap() {
    const mapObject = document.getElementById("world-map");
    const zoomInButton = document.getElementById("map-zoom-in");
    const zoomOutButton = document.getElementById("map-zoom-out");

    if (!mapObject) return;

    const initializedDocuments = new WeakSet();

    // Create the black country-name tooltip.
    const tooltip = document.getElementById("tool-tip")
        || document.createElement("div");

    tooltip.id = "tool-tip";
    document.body.appendChild(tooltip);

    // Semi-transparent information box.
	Object.assign(tooltip.style, {
    	position: "fixed",
    	display: "none",
    	visibility: "visible",
    	opacity: "1",
    	backgroundColor: "rgba(0, 0, 0, 0.8)",
    	color: "#fff",
    	padding: "12px 16px",
    	borderRadius: "8px",
    	fontSize: "14px",
    	fontFamily: "Arial, sans-serif",
    	lineHeight: "1.6",
    	whiteSpace: "pre-line",
    	maxWidth: "240px",
    	boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    	pointerEvents: "none",
    	zIndex: "9999"
	});

    // Language chosen in the accessibility menu (js/a11y.js). The map is its own SVG
    // document, so its labels are translated here rather than by the page translator.
    const language = window.cfLanguage || { code: "en", translate: text => text };
    const translate = language.translate;

    const countryNames = new Intl.DisplayNames([language.code], {
        type: "region"
    });

    function hideTooltip() {
        tooltip.style.display = "none";
    }

    function positionTooltip(x, y) {
        // Keep the label inside the browser window.
        const left = Math.max(
            8,
            Math.min(x + 16, window.innerWidth - tooltip.offsetWidth - 8)
        );

        const top = Math.max(
            8,
            Math.min(y + 16, window.innerHeight - tooltip.offsetHeight - 8)
        );

        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
    }

    function moveTooltip(event) {
        // Mouse coordinates are measured inside the embedded SVG.
        const mapPosition = mapObject.getBoundingClientRect();

        positionTooltip(
            mapPosition.left + event.clientX,
            mapPosition.top + event.clientY
        );
    }

    function showTooltip(event, countryName) {
        tooltip.textContent = countryName;
        tooltip.style.display = "block";
        moveTooltip(event);
    }

    // Information shown when hovering over a country.
    function formatCountrySummary(countryName, country) {
        const region = country?.region || "Not available";
        const score = country?.climate
            ? `${country.climate.score}/100`
            : "Not available";
        const population = country?.population
            ? country.population.population.toLocaleString("en-GB")
            : "Not available";

        // Each line is translated on its own so the line breaks stay in place.
        return [
            countryName,
            translate(`Region: ${region}`),
            translate(`CO₂ emission score: ${score}`),
            translate(`Population: ${population}`),
            translate("Click to view climate information")
        ].join("\n");
    }

    function setupMap() {
        hideTooltip();

        const svgDocument = mapObject.contentDocument;
        const svg = svgDocument?.querySelector("svg");

        if (!svg) return;
        if (initializedDocuments.has(svgDocument)) return;

        // Add country hover and keyboard-focus styling.
        const style = svgDocument.createElementNS(
            "http://www.w3.org/2000/svg",
            "style"
        );

        style.textContent = `
            path.map-country {
                cursor: pointer;
            }

            svg.zoomed-map path.map-country {
                cursor: grab;
            }

            svg.zoomed-map.is-panning path.map-country {
                cursor: grabbing;
            }

            path.map-country:focus {
                outline: none;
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

        // Select every country path, excluding SVG definitions.
        const paths = [...svg.querySelectorAll("path[id]")].filter(
            path => !path.closest(
                "defs, clipPath, mask, pattern, marker, symbol"
            )
        );

        paths.forEach(path => {
            const code = path.id.toLowerCase();

            let countryName =
                path.getAttribute("name") || code.toUpperCase();

            if (/^[a-z]{2}$/.test(code)) {
                countryName =
                    countryNames.of(code.toUpperCase()) || countryName;
            }

            path.classList.add("map-country");
            path.setAttribute("tabindex", "0");
            path.setAttribute("role", "link");
            path.setAttribute(
                "aria-label",
                translate(`${countryName}: open country information`)
            );

            // Remove the native tooltip to avoid showing two labels.
            path.querySelectorAll("title").forEach(title => {
                title.remove();
            });

            // Show and move the black tooltip when hovering.
            let countrySummary = formatCountrySummary(countryName, null);
            getCountry(code).then(country => {
                countrySummary = formatCountrySummary(countryName, country);
            });

			path.addEventListener("mouseenter", event => {
				showTooltip(event, countrySummary);
			});

            path.addEventListener("mousemove", moveTooltip);
            path.addEventListener("mouseleave", hideTooltip);

            // Show the name for keyboard users too.
            path.addEventListener("focus", () => {
                tooltip.textContent = countrySummary;
                tooltip.style.display = "block";

                const mapPosition = mapObject.getBoundingClientRect();
                const countryPosition = path.getBoundingClientRect();

                positionTooltip(
                    mapPosition.left + countryPosition.left,
                    mapPosition.top + countryPosition.top
                );
            });

            path.addEventListener("blur", hideTooltip);

            function openCountryInfo() {
                hideTooltip();

                window.location.href =
                    `countryinfo.html?code=${encodeURIComponent(code)}`;
            }

            path.addEventListener("click", openCountryInfo);

            path.addEventListener("keydown", event => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    openCountryInfo();
                }

                if (event.key === "Escape") {
                    hideTooltip();
                }
            });
        });

        prepareMapZoom(svgDocument, svg);
        initializedDocuments.add(svgDocument);
    }

    // Zoom the country shapes while keeping the background still.
    function prepareMapZoom(svgDocument, svg) {
        if (!zoomInButton || !zoomOutButton) return;

        const box = svg.viewBox.baseVal;
        const width = box.width || svg.width.baseVal.value;
        const height = box.height || svg.height.baseVal.value;

        if (!(width > 0 && height > 0)) return;

        const centreX = box.x + width / 2;
        const centreY = box.y + height / 2;

        let countries = svgDocument.getElementById("zoom-countries");

        if (!countries) {
            countries = svgDocument.createElementNS(
                "http://www.w3.org/2000/svg",
                "g"
            );

            countries.setAttribute("id", "zoom-countries");

            const paths = [...svg.querySelectorAll("path")].filter(
                path => !path.closest(
                    "defs, clipPath, mask, pattern, marker, symbol"
                )
            );

            if (!paths.length) return;

            paths.forEach(path => countries.appendChild(path));
            svg.appendChild(countries);
        }

        svg.style.overflow = "hidden";

        let zoom = 1;
        let panX = 0;
        let panY = 0;
        let dragging = false;
        let dragStart = null;
        let suppressClickUntil = 0;

        function clampPan() {
            const maxPanX = width * (zoom - 1) / 2;
            const maxPanY = height * (zoom - 1) / 2;

            panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
            panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
        }

        function updateZoom() {
            if (zoom === 1) {
                panX = 0;
                panY = 0;
            }

            clampPan();

            countries.setAttribute(
                "transform",
                `translate(${centreX + panX} ${centreY + panY}) scale(${zoom}) translate(${-centreX} ${-centreY})`
            );

            svg.classList.toggle("zoomed-map", zoom > 1);
            zoomInButton.disabled = zoom >= 3;
            zoomOutButton.disabled = zoom <= 1;

            hideTooltip();
        }

        function svgPoint(event) {
            const point = svg.createSVGPoint();
            point.x = event.clientX;
            point.y = event.clientY;

            const matrix = svg.getScreenCTM();
            return matrix ? point.matrixTransform(matrix.inverse()) : point;
        }

        svg.addEventListener("pointerdown", event => {
            if (zoom <= 1 || event.button !== 0) return;

            const point = svgPoint(event);
            dragging = true;
            dragStart = {
                x: point.x,
                y: point.y,
                panX,
                panY
            };
            hideTooltip();
        });

        svg.addEventListener("pointermove", event => {
            if (!dragging || !dragStart) return;

            const point = svgPoint(event);
            const deltaX = point.x - dragStart.x;
            const deltaY = point.y - dragStart.y;

            if (Math.hypot(deltaX, deltaY) > 2) {
                suppressClickUntil = performance.now() + 250;
                if (!svg.hasPointerCapture(event.pointerId)) {
                    svg.classList.add("is-panning");
                    svg.setPointerCapture(event.pointerId);
                }
            }

            panX = dragStart.panX + deltaX;
            panY = dragStart.panY + deltaY;
            updateZoom();
        });

        function stopPanning(event) {
            if (!dragging) return;

            dragging = false;
            svg.classList.remove("is-panning");

            if (svg.hasPointerCapture(event.pointerId)) {
                svg.releasePointerCapture(event.pointerId);
            }

            dragStart = null;
        }

        svg.addEventListener("pointerup", stopPanning);
        svg.addEventListener("pointercancel", stopPanning);

        svg.addEventListener("click", event => {
            if (performance.now() < suppressClickUntil) {
                event.preventDefault();
                event.stopPropagation();
            }
        }, true);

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

    // Hide the label when leaving the map or moving the page.
    mapObject.addEventListener("mouseleave", hideTooltip);
    window.addEventListener("scroll", hideTooltip, true);
    window.addEventListener("resize", hideTooltip);

    // Handle both newly loaded and already-loaded maps.
    mapObject.addEventListener("load", setupMap);
    setupMap();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startMap, { once: true });
} else {
    startMap();
}