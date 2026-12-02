/*
 * Accessibility menu, shared by every page.
 * Load it in <head> (not deferred) so saved settings are applied before the page is drawn,
 * straight after the language files (js/lang-de.js, lang-es.js, lang-fr.js, lang-ar.js,
 * lang-hi.js, lang-zh.js). The Language menu lists them in that order, after English.
 *
 * Settings (saved in this browser under localStorage "cf-a11y"):
 *   palette   default | redgreen | blueyellow   -> <html data-palette="...">
 *   textSize  normal  | large    | larger       -> <html data-text-size="...">
 *   font      default | readable                -> <html data-font="...">
 *   language  en | de | es | fr | ar | hi | zh-CN  -> <html lang="..." dir="ltr|rtl">
 *
 * The styles for each setting live in CSS/a11y.css. Charts ask for their colours with
 * window.cfColors(); datasets tagged with `cfColor` are recoloured when the palette changes.
 *
 * Language: the pages and scripts are written in English. With German chosen, each piece of
 * English text on the page (text, labels, alt text, tooltips) is swapped for its German
 * version from js/lang-de.js as the page is drawn, and again whenever a script adds or changes
 * text. Text that isn't part of the page, such as words drawn inside a chart or the map's SVG,
 * is translated by the script that draws it with window.cfLanguage.translate("English text").
 * Changing the language reloads the page so the charts and data are drawn again in it.
 */
(function () {
	const STORAGE_KEY = "cf-a11y";
	const AFTER_RELOAD_KEY = "cf-a11y-after-reload";
	const root = document.documentElement;
	const LANGUAGES = window.CF_LANGUAGES || {};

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
		],
		// Each language is named in itself, so people can find their own.
		language: [
			["en", "English"],
			...Object.entries(LANGUAGES).map(([code, language]) => [code, language.name])
		]
	};
	const DEFAULTS = { palette: "default", textSize: "normal", font: "default", language: "en" };
	const ATTRIBUTES = { palette: "data-palette", textSize: "data-text-size", font: "data-font", language: "lang" };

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
		// Arabic reads right to left; the browser then flips the layout (fixes in CSS/a11y.css).
		root.setAttribute("dir", LANGUAGES[settings.language]?.direction || "ltr");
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
					// Bars with one outline colour per bar (temperature chart) get matching outlines.
					if (Array.isArray(dataset.borderColor)) {
						const currentBorders = dataset.borderColor;
						dataset.borderColor = dataset.cfColors.map((tag, index) =>
							colourFor(tag) || currentBorders[index]
						);
					}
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

	// ---------- language: turning English text into the chosen language ----------

	// Attributes people read or hear (screen readers read aria-label, alt and title).
	const TRANSLATED_ATTRIBUTES = ["aria-label", "placeholder", "title", "alt", "aria-roledescription"];
	// Never translated: code, styles, and anything marked translate="no".
	const SKIPPED = 'script, style, noscript, textarea, [translate="no"]';
	// A number the way the scripts write it (en-GB): 2024, -0.53, 1,234.5. Commas must group
	// exactly three digits, so German numbers such as 2789,883 are never read as English ones.
	const NUMBER = "[+\\-−]?(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?";
	const IS_NUMBER = new RegExp(`^${NUMBER}$`);

	const collapseSpaces = text => String(text).replace(/\s+/g, " ").trim();
	const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

	// Builds the lookup tables for one language file (e.g. js/lang-de.js).
	function compileLanguage(language) {
		const words = new Map(Object.entries(language.words || {})
			.map(([english, text]) => [collapseSpaces(english), text]));
		const templates = Object.entries(language.templates || {}).map(([english, text]) => {
			const gaps = [];
			const source = collapseSpaces(english).split(/(\{#?\w+\})/).map(part => {
				const gap = /^\{(#?)(\w+)\}$/.exec(part);
				if (!gap) return escapeRegExp(part);
				gaps.push(gap[2]);
				return gap[1] ? `(${NUMBER})` : "(.+?)";
			}).join("");
			return { pattern: new RegExp(`^${source}$`), gaps, text };
		});
		return {
			words,
			templates,
			patterns: language.patterns || [],
			locale: language.locale || "en-GB",
			// What goes between translated sentences: a space, or nothing for Chinese.
			sentenceSeparator: language.sentenceSeparator ?? " ",
			// What goes between items of a list such as "Bad, Not Good": "، " in Arabic, "、" in Chinese.
			listSeparator: language.listSeparator ?? ", "
		};
	}

	const dictionary = settings.language !== "en" && LANGUAGES[settings.language]
		? compileLanguage(LANGUAGES[settings.language])
		: null;

	// Rewrites a number for the chosen language using the browser's own number formats:
	// 1,234.5 -> 1.234,5 (German), 84,075,075 -> 8,40,75,075 (Hindi lakh grouping).
	// The sign and the digits after the point are kept exactly, and numbers written without
	// commas (such as years) stay without them.
	const numberFormats = new Map();
	function localNumber(text) {
		const sign = /^[+\-−]/.test(text) ? text[0] : "";
		const digits = text.slice(sign.length);
		const decimals = Math.min((digits.split(".")[1] || "").length, 20);
		const grouped = digits.includes(",");
		const key = `${grouped}|${decimals}`;
		if (!numberFormats.has(key)) {
			numberFormats.set(key, new Intl.NumberFormat(dictionary.locale, {
				useGrouping: grouped,
				minimumFractionDigits: decimals,
				maximumFractionDigits: decimals
			}));
		}
		return sign + numberFormats.get(key).format(Number(digits.replace(/,/g, "")));
	}

	// These return the translation of a phrase (spaces already collapsed), or null if there isn't one.
	function translateExact(phrase) {
		if (dictionary.words.has(phrase)) return dictionary.words.get(phrase);
		return IS_NUMBER.test(phrase) ? localNumber(phrase) : null;
	}

	// A value filling a template gap, e.g. "Europe" in "Region: Europe" or "19.8/100" in a score.
	// A list such as "Bad, Not Good" is translated item by item when every item is listed.
	// Gaps are always shorter than the text around them, so this can't loop forever.
	function translateGap(value) {
		const single = translateExact(value) ?? translateTemplate(value);
		if (single != null) return single;
		const items = value.split(", ");
		const translated = items.length > 1 ? items.map(item => translateExact(item)) : [];
		return translated.length && translated.every(item => item != null)
			? translated.join(dictionary.listSeparator)
			: value;
	}

	function translateTemplate(phrase) {
		for (const { pattern, gaps, text } of dictionary.templates) {
			const match = pattern.exec(phrase);
			if (match) {
				return text.replace(/\{#?(\w+)\}/g, (gap, name) =>
					gaps.includes(name) ? translateGap(match[gaps.indexOf(name) + 1]) : gap);
			}
		}
		for (const [pattern, replacement] of dictionary.patterns) {
			if (pattern.test(phrase)) return phrase.replace(pattern, replacement);
		}
		return null;
	}

	const translatePhrase = phrase => translateExact(phrase) ?? translateTemplate(phrase);

	// English text -> the chosen language. Text without a translation is returned unchanged.
	function translate(text) {
		if (!dictionary || text == null) return text;
		const original = String(text);
		const phrase = collapseSpaces(original);
		if (!phrase) return original;

		// Long paragraphs (and messages joined together) are listed one sentence at a time.
		// Sentences are tried before templates so a template gap can't swallow a whole sentence.
		const sentences = phrase.split(/(?<=[.!?])\s+/);
		const bySentence = sentences.length > 1 ? sentences.map(translatePhrase) : [];
		let result = translateExact(phrase);
		if (result == null && bySentence.length && bySentence.every(sentence => sentence != null)) {
			result = bySentence.join(dictionary.sentenceSeparator);
		}
		if (result == null) result = translateTemplate(phrase);
		if (result == null && bySentence.some(sentence => sentence != null)) {
			// Some sentences are listed and some aren't: translate what we can.
			result = bySentence.map((sentence, index) => sentence ?? sentences[index]).join(" ");
		}
		if (result == null || result === phrase) return original;
		// Keep the spaces around the text so it still sits right next to links and icons.
		return original.match(/^\s*/)[0] + result + original.match(/\s*$/)[0];
	}

	window.cfLanguage = {
		code: settings.language,
		locale: LANGUAGES[settings.language]?.locale || "en-GB",
		direction: LANGUAGES[settings.language]?.direction || "ltr",
		translate
	};

	// What this script last wrote to each text node or attribute, so it isn't translated twice.
	const translatedText = new WeakMap();
	const translatedAttributes = new WeakMap();

	function translateTextNode(node) {
		if (translatedText.get(node) === node.data) return;
		const text = translate(node.data);
		if (text !== node.data) node.data = text;
		translatedText.set(node, text);
	}

	function translateAttributes(element) {
		const done = translatedAttributes.get(element) || {};
		for (const name of TRANSLATED_ATTRIBUTES) {
			const value = element.getAttribute(name);
			if (value == null || done[name] === value) continue;
			const text = translate(value);
			if (text !== value) element.setAttribute(name, text);
			done[name] = text;
		}
		translatedAttributes.set(element, done);
	}

	// Translates a text node, or an element with everything inside it.
	function translateTree(start) {
		const element = start.nodeType === Node.TEXT_NODE ? start.parentElement : start;
		if (!element || element.nodeType !== Node.ELEMENT_NODE || element.closest(SKIPPED)) return;
		if (start.nodeType === Node.TEXT_NODE) {
			translateTextNode(start);
			return;
		}
		translateAttributes(start);
		const walker = document.createTreeWalker(start, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
			acceptNode: node => (node.nodeType === Node.ELEMENT_NODE && node.matches(SKIPPED)
				? NodeFilter.FILTER_REJECT
				: NodeFilter.FILTER_ACCEPT)
		});
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
			else translateAttributes(node);
		}
	}

	// Started from <head>, so text is swapped as the page is read in, before it is shown.
	function startTranslating() {
		translateTree(root);
		new MutationObserver(records => {
			for (const record of records) {
				if (record.type === "attributes") {
					if (!record.target.closest(SKIPPED)) translateAttributes(record.target);
				} else if (record.type === "characterData") {
					translateTree(record.target);
				} else {
					record.addedNodes.forEach(translateTree);
				}
			}
		}).observe(root, {
			subtree: true,
			childList: true,
			characterData: true,
			attributes: true,
			attributeFilter: TRANSLATED_ATTRIBUTES
		});
		// One more pass once the whole page is in, in case the browser added text in pieces.
		document.addEventListener("DOMContentLoaded", () => translateTree(root));
	}

	if (dictionary) startTranslating();

	// Changing the language reloads the page. The menu opens again afterwards with a message,
	// so keyboard and screen-reader users are put back where they were.
	function reloadPage(message, focusSelector) {
		try {
			sessionStorage.setItem(AFTER_RELOAD_KEY, JSON.stringify({ message, focusSelector }));
		} catch (error) {
			// Storage unavailable: the page still reloads, just with the menu closed.
		}
		window.location.reload();
	}

	function takeAfterReload() {
		try {
			const saved = JSON.parse(sessionStorage.getItem(AFTER_RELOAD_KEY));
			sessionStorage.removeItem(AFTER_RELOAD_KEY);
			return saved;
		} catch (error) {
			return null;
		}
	}

	const languageName = code => (OPTIONS.language.find(([value]) => value === code) || [])[1] || code;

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
			input.addEventListener("change", () => update(
				key,
				value,
				`${translate(legendText)}: ${translate(spokenLabel || label)}.`,
				status
			));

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

	function languageField() {
		const field = document.createElement("div");
		field.className = "cf-a11y-field";

		const label = document.createElement("label");
		label.htmlFor = "cf-a11y-language";
		label.textContent = "Language";

		const select = document.createElement("select");
		select.id = "cf-a11y-language";
		for (const [value, name] of OPTIONS.language) {
			const option = document.createElement("option");
			option.value = value;
			option.lang = value;
			option.setAttribute("translate", "no");
			option.textContent = name;
			select.append(option);
		}
		select.value = settings.language;
		select.addEventListener("change", () => update(
			"language",
			select.value,
			`Language: ${languageName(select.value)}.`
		));

		field.append(label, select);
		return field;
	}

	function update(key, value, message, status) {
		settings[key] = value;
		saveSettings();
		// A new language is applied by reloading, so this page doesn't flip direction first.
		if (key === "language") {
			reloadPage(message, "#cf-a11y-language");
			return;
		}
		applySettings();
		if (key === "palette") recolourCharts();
		if (status) status.textContent = message;
	}

	function syncControls(menu) {
		for (const input of menu.querySelectorAll("input[type=radio]")) {
			input.checked = settings[input.name.replace("cf-a11y-", "")] === input.value;
		}
		menu.querySelector("#cf-a11y-font-toggle").checked = settings.font === "readable";
		menu.querySelector("#cf-a11y-language").value = settings.language;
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
			translate(fontToggle.checked ? "Easier-to-read font on." : "Easier-to-read font off."),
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
			const languageChanged = settings.language !== DEFAULTS.language;
			settings = { ...DEFAULTS };
			saveSettings();
			if (languageChanged) {
				reloadPage("Settings reset to default.", ".cf-a11y-reset");
				return;
			}
			applySettings();
			recolourCharts();
			syncControls(menu);
			status.textContent = translate("Settings reset to default.");
		});

		panel.append(
			heading,
			radioGroup("palette", "Colours", status),
			radioGroup("textSize", "Text size", status),
			fontFieldset,
			languageField(),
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

		// Just reloaded after a language change: reopen the menu and say what happened.
		const afterReload = takeAfterReload();
		if (afterReload) {
			menu.open = true;
			status.textContent = translate(afterReload.message);
			menu.querySelector(afterReload.focusSelector)?.focus();
		}
	}

	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildMenu);
	else buildMenu();
})();
