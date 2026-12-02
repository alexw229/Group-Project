// Wait until the page is ready before setting up the map.
function startMap() {
    const mapObject = document.getElementById("world-map");
    const zoomInButton = document.getElementById("map-zoom-in");
    const zoomOutButton = document.getElementById("map-zoom-out");

    if (!mapObject) return;

    const initializedDocuments = new WeakSet();
    // Denver Hepburn – impact filters and rating categories.
    const impactInputs = [...document.querySelectorAll('.cf-impact-filters input[name="impact"]')];
    const impactStatus = document.getElementById("cf-impact-status");
    const yearSlider = document.getElementById("map-year-slider");
    const yearOutput = document.getElementById("cf-map-year-value");
    const impactLabels = { bad: "Bad", "not-good": "Not Good", okay: "Okay", good: "Good" };
    const ratingYears = typeof getRankingYears === "function"
        ? getRankingYears().map(Number).filter(Number.isFinite)
        : [];
    if (yearSlider && ratingYears.length) {
        yearSlider.min = String(Math.min(...ratingYears));
        yearSlider.max = String(Math.max(...ratingYears));
        if (!ratingYears.includes(Number(yearSlider.value))) {
            yearSlider.value = yearSlider.max;
        }
    }
    let selectedYear = Number(yearSlider?.value) || ratingYears[0] || 2024;
    if (yearOutput) yearOutput.value = String(selectedYear);
    let refreshImpact = () => {};
    impactInputs.forEach(input => input.addEventListener("change", () => refreshImpact()));
    yearSlider?.addEventListener("input", () => {
        selectedYear = Number(yearSlider.value);
        if (yearOutput) yearOutput.value = String(selectedYear);
        refreshImpact();
    });
    let refreshPalette = () => {};
    new MutationObserver(() => refreshPalette()).observe(document.documentElement, {
        attributes: true, attributeFilter: ["data-palette"]
    });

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

    // Denver Hepburn – country hover tooltip contribution (shared map).
    function showTooltip(event, countryName) {
        tooltip.textContent = countryName;
        tooltip.style.display = "block";
        moveTooltip(event);
    }

    // Information shown when hovering over a country.
    function formatCountrySummary(countryName, country, category) {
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
    translate(`Map impact: ${impactLabels[category] || "Not available"}`),
    translate(`Rating year: ${country?.climate?.recorded_year ?? "Not available"}`),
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

            /* Denver Hepburn – grab cursor over land and sea when zoomed. */
            svg.zoomed-map,
            svg.zoomed-map path.map-country {
                cursor: grab;
                touch-action: none;
            }

            svg.zoomed-map.is-panning,
            svg.zoomed-map.is-panning path.map-country {
                cursor: grabbing;
                user-select: none;
            }

            path.map-country:focus {
                outline: none;
            }

            /* Denver Hepburn – preserve impact colours during country hover and focus. */
            path.map-country:not([data-impact-highlight]):hover,
            path.map-country:not([data-impact-highlight]):focus {
                fill: #a8c77b;
            }

            path.map-country:hover,
            path.map-country:focus {
                stroke: #000000;
                stroke-width: 2;
                vector-effect: non-scaling-stroke;
            }
        `;

        svg.appendChild(style);

        // Denver Hepburn – share the checkbox colours with the SVG gradients.
        const ns = "http://www.w3.org/2000/svg";
        const defs = svg.querySelector("defs") || svg.insertBefore(svgDocument.createElementNS(ns, "defs"), svg.firstChild);
        const gradients = [];
        for (const key of Object.keys(impactLabels)) {
            const gradient = svgDocument.createElementNS(ns, "linearGradient");
            gradient.id = `cf-impact-${key}`;
            gradient.setAttribute("x1", "0%");
            gradient.setAttribute("y1", "0%");
            gradient.setAttribute("x2", "100%");
            gradient.setAttribute("y2", "100%");
            const start = svgDocument.createElementNS(ns, "stop");
            const end = svgDocument.createElementNS(ns, "stop");
            start.setAttribute("offset", "0%");
            end.setAttribute("offset", "100%");
            gradient.append(start, end);
            defs.appendChild(gradient);
            const swatch = document.querySelector(`.cf-impact-colour.impact-${key}`);
            gradients.push({ swatch, start, end });
        }
        refreshPalette = () => {
            for (const { swatch, start, end } of gradients) {
                if (!swatch) continue;
                const colours = getComputedStyle(swatch);
                start.setAttribute("stop-color", colours.getPropertyValue("--impact-start").trim());
                end.setAttribute("stop-color", colours.getPropertyValue("--impact-end").trim());
            }
        };
        refreshPalette();
        const countriesByPath = new Map();
        let ratingsReady = false;

        // Select every country path, excluding SVG definitions.
        const paths = [...svg.querySelectorAll("path[id]")].filter(
            path => !path.closest(
                "defs, clipPath, mask, pattern, marker, symbol"
            )
        );

        // Denver Hepburn – highlight selected ratings and restore deselected countries.
        refreshImpact = () => {
            if (!ratingsReady) return;
            const selected = new Set(impactInputs.filter(input => input.checked).map(input => input.value));
            const ratings = new Map();
            let highlighted = 0;
            for (const path of paths) {
                const details = countriesByPath.get(path);
                const climate = details
                    ? getClimateRecord(details.code, selectedYear)
                    : null;
                const category = getMapImpactCategory(climate);
                if (category) ratings.set(path, category);
                const current = path.getAttribute("data-impact-highlight");
                if (details) {
                    const country = { ...details.country, climate };
                    details.summary = formatCountrySummary(details.name, country, category);
                    path.setAttribute(
                        "aria-label",
                        translate(`${details.name}: ${selectedYear} CO₂ emission score ${climate?.score ?? "not available"}; map impact ${impactLabels[category] || "not available"}; open country information`)
                    );
                }
                if (selected.has(category)) {
                    highlighted++;
                    if (current === category) continue;
                    path.style.setProperty("fill", `url(#cf-impact-${category})`);
                    path.setAttribute("data-impact-highlight", category);
                } else if (current) {
                    path.style.removeProperty("fill");
                    path.removeAttribute("data-impact-highlight");
                }
            }
            if (impactStatus) {
                const missing = paths.length - ratings.size;
                const names = [...selected].map(key => impactLabels[key]).join(", ");
                impactStatus.textContent = (selected.size
                    ? `${names}: ${highlighted} of ${ratings.size} rated map areas highlighted for ${selectedYear}.`
                    : `No categories selected. Original map colours shown for ${selectedYear}.`) +
                    ` ${missing} map areas have no rating.`;
            }
        };

        const ratingRequests = paths.map(path => {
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
            const details = { code, name: countryName, country: null, summary: "" };
            countriesByPath.set(path, details);
            let countrySummary = formatCountrySummary(countryName, null);
            // Denver Hepburn – reuse the climate rating for filters and accessible labels.
            const ratingRequest = getCountry(code).then(country => {
                details.country = country;
                const climate = getClimateRecord(code, selectedYear);
                const category = getMapImpactCategory(climate);
                countrySummary = formatCountrySummary(countryName, { ...country, climate }, category);
                path.setAttribute("aria-label", translate(`${countryName}: ${selectedYear} CO₂ emission score ${climate?.score ?? "not available"}; map impact ${impactLabels[category] || "not available"}; open country information`));
            }).catch(() => {
                countriesByPath.delete(path);
                path.setAttribute("aria-label", translate(`${countryName}: map impact not available; open country information`));
            });

			path.addEventListener("mouseenter", event => {
				showTooltip(event, details.summary || countrySummary);
			});

            path.addEventListener("mousemove", moveTooltip);
            path.addEventListener("mouseleave", hideTooltip);

            // Show the name for keyboard users too.
            path.addEventListener("focus", () => {
                tooltip.textContent = details.summary || countrySummary;
                tooltip.style.display = "block";

                const mapPosition = mapObject.getBoundingClientRect();
                const countryPosition = path.getBoundingClientRect();

                positionTooltip(
                    mapPosition.left + countryPosition.left,
                    mapPosition.top + countryPosition.top
                );
            });

            path.addEventListener("blur", hideTooltip);

            // Denver Hepburn – country click navigation contribution (shared map).
            function openCountryInfo() {
                hideTooltip();

                // Denver Hepburn – pass the impact rating only for highlighted countries.
                const category = path.getAttribute("data-impact-highlight");
                const impact = category
                    ? `&impact=${encodeURIComponent(category)}&year=${encodeURIComponent(selectedYear)}`
                    : "";
                window.location.href = `countryinfo.html?code=${encodeURIComponent(code)}${impact}`;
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
            return ratingRequest;
        });
        Promise.all(ratingRequests).then(() => {
            if (mapObject.contentDocument !== svgDocument) return;
            ratingsReady = true;
            refreshImpact();
        });

        prepareMapZoom(svgDocument, svg);
        initializedDocuments.add(svgDocument);
    }

    // Zoom the country shapes while keeping the background still.
    // Denver Hepburn – map zoom contribution; current implementation is shared.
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
        let dragStart = null;
        let moved = false;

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

        // Denver Hepburn – refine the existing group drag controls and keep clicks separate from drags.
        svg.addEventListener("pointerdown", event => {
            if (!event.isPrimary || event.button !== 0 || dragStart) return;
            moved = false;
            if (zoom <= 1) return;

            const point = svgPoint(event);
            dragStart = { id: event.pointerId, x: point.x, y: point.y,
                clientX: event.clientX, clientY: event.clientY, panX, panY };
            hideTooltip();
        });

        svg.addEventListener("pointermove", event => {
            if (!dragStart || event.pointerId !== dragStart.id) return;
            if (!moved) {
                // Use screen pixels so the drag threshold stays the same at every zoom.
                if (Math.hypot(event.clientX - dragStart.clientX,
                    event.clientY - dragStart.clientY) < 5) return;
                moved = true;
                svg.classList.add("is-panning");
                svg.setPointerCapture(event.pointerId);
            }
            const point = svgPoint(event);
            panX = dragStart.panX + point.x - dragStart.x;
            panY = dragStart.panY + point.y - dragStart.y;
            updateZoom();
        });

        function stopPanning(event) {
            if (!dragStart || event.pointerId !== dragStart.id) return;
            dragStart = null;
            svg.classList.remove("is-panning");
            if (svg.hasPointerCapture(event.pointerId)) {
                svg.releasePointerCapture(event.pointerId);
            }
        }

        svg.addEventListener("pointerup", stopPanning);
        svg.addEventListener("pointercancel", stopPanning);
        svg.addEventListener("lostpointercapture", stopPanning);
        svg.addEventListener("pointerleave", event => {
            if (!moved) stopPanning(event);
        });

        svg.addEventListener("click", event => {
            if (moved && event.detail !== 0) {
                event.preventDefault();
                event.stopPropagation();
                moved = false;
            }
        }, true);

        // Denver Hepburn – keyboard panning refinement to the shared map controls.
        // Arrow keys provide a keyboard alternative to dragging the zoomed map.
        svg.addEventListener("keydown", event => {
            if (zoom <= 1 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            switch (event.key) {
                case "ArrowLeft": panX += width * 0.08; break;
                case "ArrowRight": panX -= width * 0.08; break;
                case "ArrowUp": panY += height * 0.08; break;
                case "ArrowDown": panY -= height * 0.08; break;
                default: return;
            }
            event.preventDefault();
            updateZoom();
        });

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
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
if (!sessionStorage.getItem("mapAnimated")) {
        document.documentElement.classList.add("cf-map-intro");
        sessionStorage.setItem("mapAnimated", "true");
    }
}
