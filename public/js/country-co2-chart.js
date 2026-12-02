function showImpactContext(country, history, requestedImpact, requestedYear) {
    if (!requestedImpact) return false;

    const rating = requestedYear === null
        ? country.climate
        : getClimateRecord(country.countryCode, requestedYear);
    if (requestedYear !== null && !rating) {
        console.warn(`No climate rating is available for ${country.countryCode} in ${requestedYear}.`);
        return false;
    }
    if (requestedImpact !== getMapImpactCategory(rating)) return false;

    const labels = { bad: "Bad", "not-good": "Not Good", okay: "Okay", good: "Good" };
    const record = history.find(row => row.recordedYear === Number(rating.recorded_year));
    const value = record?.co2PerCapita;
    const disclosures = document.querySelector(".emissions-disclosures");
    const overview = document.getElementById("emissions-overview-title");
    if (!disclosures || !overview) throw new Error("Emissions filter information is incomplete.");

    const note = document.createElement("p");
    note.className = "topic-description";
    const emissions = Number.isFinite(value)
        ? ` ${value.toLocaleString("en-GB", { maximumFractionDigits: 3 })} tonnes of CO₂ per person in ${rating.recorded_year}.`
        : " Emissions for the rating year are unavailable.";
    note.textContent = `Global emissions impact: ${labels[requestedImpact]} — ${rating.score}/100 (${rating.recorded_year}).${emissions} The rating compares CO₂ emissions per person with other countries in the same year.`;
    const heading = document.createElement("h3");
    heading.id = "map-impact-info-title";
    heading.textContent = "Emissions information based on map filter";
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "map-impact-close";
    closeButton.setAttribute("aria-label", "Close emissions information");
    closeButton.textContent = "\u00d7";
    const header = document.createElement("div");
    header.className = "country-chart-heading map-impact-header";
    header.append(heading, closeButton);
    const body = document.createElement("div");
    body.className = "country-chart-body";
    body.append(note);
    const infoCard = document.createElement("section");
    infoCard.className = "country-chart-card map-impact-info";
    infoCard.setAttribute("aria-labelledby", heading.id);
    infoCard.append(header, body);
    closeButton.addEventListener("click", () => {
        infoCard.hidden = true;
        overview.focus();
    });
    disclosures.before(infoCard);
    return true;
}

async function showCountryCO2Chart() {
	const canvas = document.getElementById("CountryCO2Chart");
	const totalCanvas = document.getElementById("CountryTotalCO2Chart");
	const landUseCanvas = document.getElementById("CountryLandUseCO2Chart");
	const params = new URLSearchParams(window.location.search);
	const countryCode = params.get("code")?.toLowerCase();

	if (!canvas || !totalCanvas || !landUseCanvas || !countryCode) return;

	try {
		const country = await getCountry(countryCode);
		if (!country) return;
		const history = await getEmissionHistory(countryCode);
		if (!Array.isArray(history)) throw new Error("Emissions history is unavailable.");

		const metrics = {
			co2Total: { label: "Total CO2", unit: "million tonnes", status: "emissions-total-status" },
			landUseCo2: { label: "Land-use CO2", unit: "million tonnes", status: "emissions-land-use-status" },
			co2PerCapita: { label: "CO2 per person", unit: "tonnes per person", status: "emissions-per-capita-status" }
		};
		const controls = document.getElementById("emissions-overview-controls");
		const message = document.getElementById("emissions-overview-message");
		const overview = document.getElementById("emissions-overview-data");
		const overviewTitle = document.getElementById("emissions-overview-metric");
		const latestOverview = document.getElementById("emissions-overview-latest");
		if (!controls || !message || !overview || !overviewTitle || !latestOverview) throw new Error("Emissions overview is incomplete.");
		const choices = [...controls.querySelectorAll('input[type="checkbox"]')];

		function setOverviewText(id, text) {
			const element = document.getElementById(id);
			if (!element) throw new Error(`Emissions overview element "${id}" is missing.`);
			element.textContent = text;
		}

		function showOverview(choice) {
			if (!choice) {
				overview.hidden = true;
				overviewTitle.hidden = true;
				latestOverview.hidden = true;
				message.hidden = false;
				message.textContent = "Select an emissions overview to display.";
				return;
			}

			const metric = metrics[choice.value];
			const records = history.filter(record => record[choice.value] != null);
			const latest = records[records.length - 1];
			const highest = records.reduce((current, record) =>
				record[choice.value] > current[choice.value] ? record : current
			);
			const lowest = records.reduce((current, record) =>
				record[choice.value] < current[choice.value] ? record : current
			);
			const recent = records.filter(record => record.recordedYear >= latest.recordedYear - 9);
			const average = recent.reduce((sum, record) => sum + record[choice.value], 0) / recent.length;
			const formatValue = value =>
				`${value.toLocaleString("en-GB", { maximumFractionDigits: 3 })} ${metric.unit}`;

			setOverviewText("emissions-overview-metric", metric.label);
			setOverviewText("emissions-overview-latest-label", `Latest ${metric.label} (${latest.recordedYear})`);
			setOverviewText("emissions-overview-latest-value", formatValue(latest[choice.value]));
			setOverviewText("emissions-overview-highest-label", `Highest ${metric.label}`);
			setOverviewText("emissions-overview-highest-value", formatValue(highest[choice.value]));
			setOverviewText("emissions-overview-highest-year", String(highest.recordedYear));
			setOverviewText("emissions-overview-lowest-label", `Lowest ${metric.label}`);
			setOverviewText("emissions-overview-lowest-value", formatValue(lowest[choice.value]));
			setOverviewText("emissions-overview-lowest-year", String(lowest.recordedYear));
			setOverviewText("emissions-overview-average-label", recent.length === 10
				? `10-year average ${metric.label}`
				: `Recent average ${metric.label}`);
			setOverviewText("emissions-overview-average-value", formatValue(average));
			setOverviewText("emissions-overview-average-period", recent.length === 10
				? `${recent[0].recordedYear}–${latest.recordedYear}`
				: `${recent.length} available years (${recent[0].recordedYear}–${latest.recordedYear})`);
			setOverviewText("emissions-overview-history-period", `${records[0].recordedYear}–${latest.recordedYear}`);
			setOverviewText("emissions-overview-history-count", `${records.length} years of records`);
			message.hidden = true;
			overviewTitle.hidden = false;
			latestOverview.hidden = false;
			overview.hidden = false;
		}

		for (const choice of choices) {
			const metric = metrics[choice.value];
			if (!metric) throw new Error(`Unknown emissions overview "${choice.value}".`);
			choice.disabled = !history.some(record => record[choice.value] != null);
			setOverviewText(metric.status, choice.disabled ? "(data unavailable)" : "");
			choice.addEventListener("change", () => {
				if (choice.checked) {
					for (const other of choices) {
						if (other !== choice) other.checked = false;
					}
				}
				showOverview(choices.find(option => option.checked));
			});
		}

		// Denver Hepburn – select CO₂ per person only when arriving via an active map filter.
		const filteredView = showImpactContext(country, history, params.get("impact"), params.get("year"));
		const firstAvailable = (filteredView && choices.find(choice => choice.value === "co2PerCapita" && !choice.disabled))
			|| choices.find(choice => !choice.disabled);
		if (firstAvailable) {
			firstAvailable.checked = true;
			showOverview(firstAvailable);
		} else {
			controls.hidden = true;
			message.hidden = false;
			message.textContent = "Emissions overview is unavailable for this country.";
		}

		if (typeof Chart === "undefined") {
			console.error("Chart.js did not load.");
			return;
		}

		function showUnavailableMessage(targetCanvas, message) {
			targetCanvas.parentElement.classList.add("is-unavailable");
			const chartCard = targetCanvas.closest(".country-chart-card");
			if (!chartCard) throw new Error("Country chart card is missing.");
			chartCard.classList.add("has-unavailable-data");
			targetCanvas.hidden = true;
			const messageElement = document.createElement("p");
			messageElement.className = "chart-unavailable-message";
			messageElement.setAttribute("role", "status");
			messageElement.textContent = message;
			targetCanvas.parentElement.append(messageElement);
		}

		// Chart text is drawn on the canvas, not the page, so it is translated here (js/a11y.js language setting).
		const language = window.cfLanguage || { locale: "en-GB", translate: text => text };
		const translate = language.translate;

		function createEmissionsChart(targetCanvas, key, label, yLabel, tooltipLabel) {
			const records = history.filter(record => record[key] != null);
			if (!records.length) {
				showUnavailableMessage(targetCanvas, `${label} data is unavailable`);
				return;
			}

			// Main chart colour from the accessibility menu's palette (js/a11y.js): green by default.
			const lineColour = (window.cfColors ? window.cfColors() : { bar: "#16803c" }).bar;
			new Chart(targetCanvas, {
				type: "line",
				data: {
					labels: records.map(record => record.recordedYear),
					datasets: [{
						label: `${country.countryName} ${translate(label)}`,
						data: records.map(record => record[key]),
						borderColor: lineColour,
						backgroundColor: `${lineColour}1f`,
						pointBackgroundColor: lineColour,
						cfColor: "bar", // lets the accessibility menu recolour this line when the palette changes
						pointBorderColor: "#ffffff",
						pointBorderWidth: 1,
						pointRadius: 2,
						pointHoverRadius: 4,
						fill: true,
						tension: 0.2
					}]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					locale: language.locale,
					interaction: { mode: "index", intersect: false },
					plugins: {
						legend: { display: false },
						tooltip: {
							rtl: language.direction === "rtl",
							callbacks: { label: context => translate(`${context.parsed.y} ${tooltipLabel}`) }
						}
					},
					scales: {
						x: {
							title: { display: true, text: translate("Year") },
							grid: { color: "rgba(105, 127, 158, 0.16)" }
						},
						y: {
							beginAtZero: false,
							title: { display: true, text: translate(yLabel) },
							grid: { color: "rgba(105, 127, 158, 0.16)" }
						}
					}
				}
			});
		}

		createEmissionsChart(canvas, "co2PerCapita", "CO2 per person", "Tonnes per person", "tonnes per person");
		createEmissionsChart(totalCanvas, "co2Total", "Total CO2", "Million tonnes", "million tonnes");
		createEmissionsChart(landUseCanvas, "landUseCo2", "Land-use CO2", "Million tonnes", "million tonnes");
	} catch (error) {
		console.error("Couldn't load the country emissions overview or charts:", error);
	}
}

showCountryCO2Chart();
