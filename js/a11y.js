/*
 * Accessibility menu, shared by every page.
 * Load it in <head> (not deferred) so saved settings are applied before the page is drawn.
 *
 * Settings (saved in this browser under localStorage "cf-a11y"):
 *   palette   default | redgreen | blueyellow   -> <html data-palette="...">
 *   textSize  normal  | large    | larger       -> <html data-text-size="...">
 *   font      default | readable                -> <html data-font="...">
 *
 * The styles for each setting live in CSS/a11y.css. Charts ask for their colours with
 * window.cfColors(); datasets tagged with `cfColor` are recoloured when the palette changes.
 */
(function () {
	const STORAGE_KEY = "cf-a11y";
	const root = document.documentElement;

	const OPTIONS = {
		palette: [
			["default", "Default"],
			["redgreen", "Red-green safe"],
			["blueyellow", "Blue-yellow safe"]
		],
		textSize: [
			["normal", "A", "Normal text"],
			["large", "A+", "Large text"],
			["larger", "A++", "Larger text"]
		],
		font: [
			["default", "Default font"],
			["readable", "Easier-to-read font and spacing"]
		]
	};
	const DEFAULTS = { palette: "default", textSize: "normal", font: "default" };
	const ATTRIBUTES = { palette: "data-palette", textSize: "data-text-size", font: "data-font" };

	// Chart colours per palette. "default" is the site's original colours.
	// Alternative palettes use contrasting colours for different types of colour vision.
	const PALETTES = {
		default: { series: ["#16803c", "#2563eb", "#d97706", "#9333ea", "#dc2626", "#0891b2", "#854d0e", "#be185d"], bar: "#16803c", line: "#00a7d8" },
		redgreen: { series: ["#0072B2", "#E69F00", "#CC79A7", "#333333", "#56B4E9", "#D55E00", "#009E73", "#F0E442"], bar: "#0072B2", line: "#E69F00" },
		blueyellow: { series: ["#C0392B", "#007C80", "#333333", "#E78AC3", "#7B3294", "#1B7837", "#E66101", "#5E3C99"], bar: "#007C80", line: "#C0392B" }
	};

	const isValid = (key, value) => OPTIONS[key].some(([option]) => option === value);

	function readSettings() {
		const settings = { ...DEFAULTS };
		try {
			const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
			for (const key of Object.keys(DEFAULTS)) {
				if (saved && isValid(key, saved[key])) settings[key] = saved[key];
			}
		} catch (error) {
			// Blocked storage or a broken saved value: fall back to the defaults.
		}
		return settings;
	}

	function saveSettings() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
		} catch (error) {
			// Storage unavailable (e.g. private window): settings still apply to this page.
		}
	}

	function loadReadableFont() {
		if (document.getElementById("cf-a11y-font")) return;
		const link = document.createElement("link");
		link.id = "cf-a11y-font";
		link.rel = "stylesheet";
		link.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap";
		document.head.append(link);
	}

	function applySettings() {
		for (const [key, attribute] of Object.entries(ATTRIBUTES)) root.setAttribute(attribute, settings[key]);
		if (settings.font === "readable") loadReadableFont();
	}

	// Colour for a dataset tag: "series0".."series7", "bar" or "line".
	function colourFor(tag) {
		const palette = PALETTES[settings.palette];
		const series = /^series(\d+)$/.exec(tag || "");
		if (series) return palette.series[Number(series[1]) % palette.series.length];
		return palette[tag] || null;
	}

	function recolourCharts() {
		if (typeof window.Chart === "undefined" || !window.Chart.instances) return;
		for (const chart of Object.values(window.Chart.instances)) {
			let changed = false;
			for (const dataset of chart.data.datasets) {
				if (Array.isArray(dataset.cfColors)) {
					const currentColours = Array.isArray(dataset.backgroundColor) ? dataset.backgroundColor : [];
					dataset.backgroundColor = dataset.cfColors.map((tag, index) =>
						colourFor(tag) || currentColours[index]
					);
					changed = true;
				}
				const colour = colourFor(dataset.cfColor);
				if (!colour) continue;
				dataset.borderColor = colour;
				dataset.backgroundColor = dataset.fill === true ? `${colour}1f` : colour;
				dataset.pointBackgroundColor = colour;
				changed = true;
			}
			if (changed) chart.update();
		}
	}

	let settings = readSettings();
	applySettings();

	window.cfColors = () => {
		const palette = PALETTES[settings.palette];
		return { series: [...palette.series], bar: palette.bar, line: palette.line };
	};

	// ---------- the menu ----------

	function radioGroup(key, legendText, status) {
		const fieldset = document.createElement("fieldset");
		const legend = document.createElement("legend");
		legend.textContent = legendText;
		fieldset.append(legend);

		for (const [value, label, spokenLabel] of OPTIONS[key]) {
			const id = `cf-a11y-${key}-${value}`;
			const input = document.createElement("input");
			input.type = "radio";
			input.name = `cf-a11y-${key}`;
			input.id = id;
			input.value = value;
			input.checked = settings[key] === value;
			input.addEventListener("change", () => update(key, value, `${legendText}: ${spokenLabel || label}.`, status));

			const labelEl = document.createElement("label");
			labelEl.htmlFor = id;
			labelEl.textContent = label;
			if (spokenLabel) labelEl.setAttribute("aria-label", spokenLabel);

			const option = document.createElement("span");
			option.className = "cf-a11y-option";
			option.append(input, labelEl);
			fieldset.append(option);
		}
		return fieldset;
	}

	function update(key, value, message, status) {
		settings[key] = value;
		applySettings();
		saveSettings();
		if (key === "palette") recolourCharts();
		if (status) status.textContent = message;
	}

	function syncControls(menu) {
		for (const input of menu.querySelectorAll("input[type=radio]")) {
			input.checked = settings[input.name.replace("cf-a11y-", "")] === input.value;
		}
		menu.querySelector("#cf-a11y-font-toggle").checked = settings.font === "readable";
	}

	function buildMenu() {
		const header = document.querySelector("body > header") || document.querySelector("header");
		if (!header || header.querySelector(".cf-a11y-menu")) return;

		const menu = document.createElement("details");
		menu.className = "cf-a11y-menu";

		const summary = document.createElement("summary");
		summary.setAttribute("aria-label", "Accessibility settings");
		summary.innerHTML = '<span class="cf-a11y-icon" aria-hidden="true">Aa</span><span class="cf-a11y-summary-text">Accessibility</span>';

		const panel = document.createElement("div");
		panel.className = "cf-a11y-panel";

		const heading = document.createElement("p");
		heading.className = "cf-a11y-heading";
		heading.textContent = "Accessibility settings";

		const status = document.createElement("p");
		status.className = "cf-a11y-status";
		status.setAttribute("role", "status");
		status.setAttribute("aria-live", "polite");

		const fontLabel = document.createElement("label");
		fontLabel.className = "cf-a11y-toggle";
		const fontToggle = document.createElement("input");
		fontToggle.type = "checkbox";
		fontToggle.id = "cf-a11y-font-toggle";
		fontToggle.checked = settings.font === "readable";
		fontToggle.addEventListener("change", () => update(
			"font",
			fontToggle.checked ? "readable" : "default",
			fontToggle.checked ? "Easier-to-read font on." : "Easier-to-read font off.",
			status
		));
		fontLabel.append(fontToggle, " Easier-to-read font and spacing");

		const fontFieldset = document.createElement("fieldset");
		const fontLegend = document.createElement("legend");
		fontLegend.textContent = "Reading";
		fontFieldset.append(fontLegend, fontLabel);

		const reset = document.createElement("button");
		reset.type = "button";
		reset.className = "cf-a11y-reset";
		reset.textContent = "Reset to default";
		reset.addEventListener("click", () => {
			settings = { ...DEFAULTS };
			applySettings();
			saveSettings();
			recolourCharts();
			syncControls(menu);
			status.textContent = "Settings reset to default.";
		});

		panel.append(
			heading,
			radioGroup("palette", "Colours", status),
			radioGroup("textSize", "Text size", status),
			fontFieldset,
			reset,
			status
		);
		menu.append(summary, panel);

		// Close with Escape or by clicking elsewhere, like the Countries menu (js/search.js).
		menu.addEventListener("keydown", event => {
			if (event.key === "Escape" && menu.open) {
				menu.open = false;
				summary.focus();
			}
		});
		document.addEventListener("click", event => {
			if (!menu.contains(event.target)) menu.open = false;
		});

		const nav = header.querySelector("nav");
		if (nav) nav.after(menu);
		else header.append(menu);
	}

	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildMenu);
	else buildMenu();
})();
