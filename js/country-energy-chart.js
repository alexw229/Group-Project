async function showCountryEnergyCharts() {
	const primaryCanvas = document.getElementById("CountryPrimaryEnergyChart");
	const renewableCanvas = document.getElementById("CountryRenewableEnergyChart");
	const countryCode = new URLSearchParams(window.location.search).get("code")?.toLowerCase();

	if (!primaryCanvas || !renewableCanvas || !countryCode) return;

	try {
		const country = await getCountry(countryCode);
		const history = (await getEnergyHistory(countryCode)) || [];
		if (!country) return;

		function setOverviewText(id, value) {
			const element = document.getElementById(id);
			if (!element) throw new Error(`Energy overview element "${id}" is missing.`);
			element.textContent = value;
		}

		const primaryRecords = history.filter(record => record.primaryEnergy != null);
		const renewableShareRecords = history.filter(record => record.renewableShare != null);
		const formatEnergy = value =>
			`${Number(value).toLocaleString("en-GB", { maximumFractionDigits: 2 })} TWh`;
		const formatShare = value =>
			`${Number(value).toLocaleString("en-GB", { maximumFractionDigits: 2 })}%`;

		function renderEnergySeries(records, prefix, key, formatValue, metricName) {
			if (!records.length) return;

			const latest = records.reduce((current, record) =>
				record.recordedYear > current.recordedYear ? record : current
			);
			const highest = records.reduce((current, record) =>
				record[key] > current[key] ? record : current
			);
			const lowest = records.reduce((current, record) =>
				record[key] < current[key] ? record : current
			);
			const recentRecords = records.filter(record => record.recordedYear >= latest.recordedYear - 9);
			const average = recentRecords.reduce((sum, record) => sum + record[key], 0) / recentRecords.length;

			setOverviewText(`${prefix}-latest-year`, String(latest.recordedYear));
			setOverviewText(`${prefix}-latest-value`, formatValue(latest[key]));
			setOverviewText(`${prefix}-highest-value`, formatValue(highest[key]));
			setOverviewText(`${prefix}-highest-year`, String(highest.recordedYear));
			setOverviewText(`${prefix}-lowest-value`, formatValue(lowest[key]));
			setOverviewText(`${prefix}-lowest-year`, String(lowest.recordedYear));
			setOverviewText(`${prefix}-average-value`, formatValue(average));
			setOverviewText(`${prefix}-average-label`, recentRecords.length === 10
				? `10-year average ${metricName}`
				: `Recent average ${metricName}`);
			setOverviewText(`${prefix}-average-period`, recentRecords.length === 10
				? `${recentRecords[0].recordedYear}–${latest.recordedYear}`
				: `${recentRecords.length} available years (${recentRecords[0].recordedYear}–${latest.recordedYear})`);
			setOverviewText(`${prefix}-history-period`, `${records[0].recordedYear}–${records[records.length - 1].recordedYear}`);
			setOverviewText(`${prefix}-history-count`, `${records.length} years of records`);
		}

		renderEnergySeries(primaryRecords, "energy-primary", "primaryEnergy", formatEnergy, "primary energy");
		renderEnergySeries(renewableShareRecords, "energy-renewable", "renewableShare", formatShare, "renewable share");

		const energyOverviewControls = document.getElementById("energy-overview-controls");
		const energyOverviewUnavailable = document.getElementById("energy-overview-unavailable");
		const overviewSlider = document.getElementById("energy-overview-slider");
		const primaryToggleLabel = document.getElementById("energy-primary-toggle-label");
		const renewableToggleLabel = document.getElementById("energy-renewable-toggle-label");
		const primaryOverview = document.getElementById("energy-primary-overview");
		const renewableOverview = document.getElementById("energy-renewable-overview");
		const hasPrimaryData = primaryRecords.length > 0;
		const hasRenewableData = renewableShareRecords.length > 0;
		const hasEnergyData = hasPrimaryData || hasRenewableData;
		if (!overviewSlider || !primaryToggleLabel || !renewableToggleLabel || !primaryOverview || !renewableOverview) {
			throw new Error("Energy overview controls are incomplete.");
		}

		document.getElementById("energy-primary-toggle-status").textContent =
			hasPrimaryData ? "" : "(data unavailable)";
		document.getElementById("energy-renewable-toggle-status").textContent =
			hasRenewableData ? "" : "(data unavailable)";
		energyOverviewControls.hidden = !hasEnergyData;
		energyOverviewUnavailable.hidden = hasEnergyData;
		overviewSlider.disabled = !(hasPrimaryData && hasRenewableData);
		overviewSlider.checked = !hasPrimaryData && hasRenewableData;

		function updateOverviewSelection() {
			const showPrimary = !overviewSlider.checked;
			primaryOverview.hidden = !hasPrimaryData || !showPrimary;
			renewableOverview.hidden = !hasRenewableData || showPrimary;
			primaryToggleLabel.classList.toggle("is-selected", showPrimary);
			renewableToggleLabel.classList.toggle("is-selected", !showPrimary);
			overviewSlider.setAttribute("aria-controls",
				showPrimary ? "energy-primary-overview" : "energy-renewable-overview");
		}

		updateOverviewSelection();
		overviewSlider.addEventListener("change", updateOverviewSelection);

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

		if (!primaryRecords.length) {
			showUnavailableMessage(primaryCanvas, "Primary energy data is unavailable");
		} else {
			new Chart(primaryCanvas, {
				type: "line",
				data: {
					labels: primaryRecords.map(record => record.recordedYear),
					datasets: [{
						label: `${country.countryName} primary energy`,
						data: primaryRecords.map(record => record.primaryEnergy),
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
						tooltip: {
							callbacks: {
								label: context => `${context.parsed.y} TWh`
							}
						}
					},
					scales: {
						x: {
							title: { display: true, text: "Year" },
							ticks: { maxTicksLimit: 12, maxRotation: 45, minRotation: 45 }
						},
						y: {
							beginAtZero: true,
							title: { display: true, text: "Primary energy (TWh)" }
						}
					}
				}
			});
		}

		const renewableRecords = history.filter(record =>
			record.primaryEnergy != null && record.renewableShare != null
		).map(record => ({
			recordedYear: record.recordedYear,
			primaryEnergy: record.primaryEnergy,
			renewableShare: record.renewableShare
		}));

		if (!renewableRecords.length) {
			showUnavailableMessage(renewableCanvas, "Renewable energy data is unavailable");
		} else {
			// Colours come from the accessibility menu's palette (js/a11y.js) when it is loaded.
			const colors = window.cfColors ? window.cfColors() : { bar: "#16803c", line: "#00a7d8" };
			new Chart(renewableCanvas, {
				data: {
					labels: renewableRecords.map(record => record.recordedYear),
					datasets: [{
						type: "bar",
						label: "Primary energy (TWh)",
						data: renewableRecords.map(record => record.primaryEnergy),
						backgroundColor: colors.bar,
						borderColor: colors.bar,
						cfColor: "bar",
						borderWidth: 1,
						yAxisID: "energy",
						barPercentage: 0.7,
						categoryPercentage: 0.75,
						maxBarThickness: 24,
						order: 1
					}, {
						type: "line",
						label: "Renewable share (%)",
						data: renewableRecords.map(record => record.renewableShare),
						borderColor: colors.line,
						backgroundColor: colors.line,
						pointBackgroundColor: colors.line,
						cfColor: "line",
						pointBorderColor: "#ffffff",
						pointBorderWidth: 2,
						pointRadius: 4,
						pointHoverRadius: 6,
						yAxisID: "percentage",
						order: -1,
						clip: false,
						tension: 0.2
					}]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					interaction: { mode: "index", intersect: false },
					plugins: {
						legend: { position: "bottom" },
						tooltip: {
							callbacks: {
								label: context => context.datasetIndex === 0
									? `${context.parsed.y.toFixed(1)} TWh primary energy`
									: `${context.parsed.y}% renewable share`
							}
						}
					},
					scales: {
						x: {
							title: { display: true, text: "Year" },
							ticks: { maxTicksLimit: 12, maxRotation: 45, minRotation: 45 }
						},
						energy: {
							type: "linear",
							position: "left",
							beginAtZero: true,
							title: { display: true, text: "Primary energy (TWh)" },
							grid: { color: "rgba(105, 127, 158, 0.16)" }
						},
						percentage: {
							type: "linear",
							position: "right",
							beginAtZero: true,
							ticks: { callback: value => `${value}%` },
							title: { display: true, text: "Renewable share (%)" },
							grid: { drawOnChartArea: false }
						}
					}
				}
			});
		}

	} catch (error) {
		console.error("Couldn't load the country energy charts:", error);
	}
}

showCountryEnergyCharts();
