async function showCountryTemperatureChart() {
	const canvas = document.getElementById("CountryTemperatureChart");
	const countryCode = new URLSearchParams(window.location.search).get("code")?.toLowerCase();

	if (!canvas || !countryCode) return;

	try {
		const country = await getCountry(countryCode);
		const history = await getTemperatureHistory(countryCode);
		if (!country) return;

		const records = (history || []).filter(record => record.temperatureAnomaly != null);
		if (!records.length) {
			document.getElementById("temperature-overview-latest").hidden = true;
			document.getElementById("temperature-overview-grid").hidden = true;
			document.getElementById("temperature-overview-unavailable").hidden = false;
			canvas.parentElement.classList.add("is-unavailable");
			const chartCard = canvas.closest(".country-chart-card");
			if (!chartCard) throw new Error("Country chart card is missing.");
			chartCard.classList.add("has-unavailable-data");
			canvas.hidden = true;
			const messageElement = document.createElement("p");
			messageElement.className = "chart-unavailable-message";
			messageElement.setAttribute("role", "status");
			messageElement.textContent = "Temperature anomaly data is unavailable";
			canvas.parentElement.append(messageElement);
			return;
		}

		const latest = records.reduce((current, record) =>
			record.recordedYear > current.recordedYear ? record : current
		);
		const highest = records.reduce((current, record) =>
			record.temperatureAnomaly > current.temperatureAnomaly ? record : current
		);
		const lowest = records.reduce((current, record) =>
			record.temperatureAnomaly < current.temperatureAnomaly ? record : current
		);
		const recentRecords = records.filter(record => record.recordedYear >= latest.recordedYear - 9);
		const average = recentRecords.reduce((sum, record) => sum + record.temperatureAnomaly, 0) / recentRecords.length;
		const formatAnomaly = value => `${value > 0 ? "+" : ""}${value.toFixed(2)} °C`;
		const setText = (id, value) => {
			const element = document.getElementById(id);
			if (!element) throw new Error(`Temperature overview element "${id}" is missing.`);
			element.textContent = value;
		};
		const setAnomaly = (id, value) => {
			const element = document.getElementById(id);
			if (!element) throw new Error(`Temperature overview element "${id}" is missing.`);
			element.textContent = formatAnomaly(value);
			element.classList.toggle("is-positive", value > 0);
			element.classList.toggle("is-negative", value < 0);
		};

		setText("temperature-latest-year", String(latest.recordedYear));
		setAnomaly("temperature-latest-value", latest.temperatureAnomaly);
		setText("temperature-latest-context", latest.temperatureAnomaly > 0
			? "Warmer than the reference average"
			: latest.temperatureAnomaly < 0
				? "Cooler than the reference average"
				: "At the reference average");
		setAnomaly("temperature-highest-value", highest.temperatureAnomaly);
		setText("temperature-highest-year", String(highest.recordedYear));
		setAnomaly("temperature-lowest-value", lowest.temperatureAnomaly);
		setText("temperature-lowest-year", String(lowest.recordedYear));
		setAnomaly("temperature-average-value", average);
		setText("temperature-average-label", recentRecords.length === 10
			? "10-year average anomaly"
			: "Recent average anomaly");
		setText("temperature-average-period", recentRecords.length === 10
			? `${recentRecords[0].recordedYear}–${latest.recordedYear}`
			: `${recentRecords.length} available years (${recentRecords[0].recordedYear}–${latest.recordedYear})`);
		setText("temperature-history-period", `${records[0].recordedYear}–${records[records.length - 1].recordedYear}`);
		setText("temperature-history-count", `${records.length} years of records`);

		if (typeof Chart === "undefined") {
			console.error("Chart.js did not load.");
			return;
		}

		const colors = window.cfColors ? window.cfColors() : { bar: "#16803c", line: "#00a7d8" };
		// Chart text is drawn on the canvas, not the page, so it is translated here (js/a11y.js language setting).
		const language = window.cfLanguage || { locale: "en-GB", translate: text => text };
		const translate = language.translate;
		new Chart(canvas, {
			type: "bar",
			data: {
				labels: records.map(record => record.recordedYear),
				datasets: [{
					label: `${country.countryName} ${translate("temperature anomaly")}`,
					data: records.map(record => record.temperatureAnomaly),
					backgroundColor: records.map(record =>
						record.temperatureAnomaly < 0 ? colors.line : colors.bar
					),
					borderColor: records.map(record =>
						record.temperatureAnomaly < 0 ? colors.line : colors.bar
					),
					// Lets the accessibility menu recolour each bar when the colour palette changes.
					cfColors: records.map(record => (record.temperatureAnomaly < 0 ? "line" : "bar")),
					borderWidth: 1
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
						callbacks: {
							label: context => translate(`${context.parsed.y} °C`)
						}
					}
				},
				scales: {
					x: {
						title: { display: true, text: translate("Year") },
						ticks: { maxTicksLimit: 12, maxRotation: 45, minRotation: 45 },
						grid: { color: "rgba(105, 127, 158, 0.16)" }
					},
					y: {
						beginAtZero: true,
						title: { display: true, text: translate("Temperature anomaly (°C)") },
						grid: { color: "rgba(105, 127, 158, 0.16)" }
					}
				}
			}
		});
	} catch (error) {
		console.error("Couldn't load the country temperature chart:", error);
	}
}

showCountryTemperatureChart();
