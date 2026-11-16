async function showCountryCO2Chart() {
	const canvas = document.getElementById("CountryCO2Chart");
	const totalCanvas = document.getElementById("CountryTotalCO2Chart");
	const landUseCanvas = document.getElementById("CountryLandUseCO2Chart");
	const countryCode = new URLSearchParams(window.location.search).get("code")?.toLowerCase();

	if (!canvas || !totalCanvas || !landUseCanvas || !countryCode) return;
	if (typeof Chart === "undefined") {
		console.error("Chart.js did not load.");
		return;
	}

	try {
		const country = await getCountry(countryCode);
		const history = await getEmissionHistory(countryCode);
		if (!country) return;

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

		function createEmissionsChart(targetCanvas, key, label, yLabel, tooltipLabel) {
			const records = (history || []).filter(record => record[key] != null);
			if (!records.length) {
				showUnavailableMessage(targetCanvas, `${label} data is unavailable`);
				return;
			}

			new Chart(targetCanvas, {
				type: "line",
				data: {
					labels: records.map(record => record.recordedYear),
					datasets: [{
						label: `${country.countryName} ${label}`,
						data: records.map(record => record[key]),
						borderColor: "#16803c",
						backgroundColor: "rgba(22, 128, 60, 0.12)",
						pointBackgroundColor: "#16803c",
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
					interaction: { mode: "index", intersect: false },
					plugins: {
						legend: { display: false },
						tooltip: { callbacks: { label: context => `${context.parsed.y} ${tooltipLabel}` } }
					},
					scales: {
						x: {
							title: { display: true, text: "Year" },
							grid: { color: "rgba(105, 127, 158, 0.16)" }
						},
						y: {
							beginAtZero: false,
							title: { display: true, text: yLabel },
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
		console.error("Couldn't load the country CO2 chart:", error);
	}
}

showCountryCO2Chart();
