const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { JSDOM } = require("jsdom");

const root = path.join(__dirname, "..");
const script = fs.readFileSync(path.join(root, "js", "map.js"), "utf8");

test("map year slider updates scores and clears missing-year colors", async () => {
	const dom = new JSDOM(`<!doctype html><body>
		<fieldset class="cf-impact-filters">
			<input type="checkbox" name="impact" value="bad">
			<input type="checkbox" name="impact" value="okay">
		</fieldset>
		<p id="cf-impact-status"></p>
		<object id="world-map"></object>
		<input id="map-year-slider" type="range" min="1990" max="2024" value="2024">
		<output id="cf-map-year-value">2024</output>
	</body>`, { runScripts: "outside-only" });
	const { window } = dom;
	const mapObject = window.document.getElementById("world-map");
	const svgDom = new JSDOM(
		'<svg xmlns="http://www.w3.org/2000/svg"><path id="aa"/><path id="bb"/></svg>',
		{ contentType: "image/svg+xml" }
	);
	const records = {
		aa: {
			2024: { score: 10, rating: "Poor", recorded_year: 2024 },
			2023: { score: 70, rating: "Fair", recorded_year: 2023 }
		},
		bb: {
			2024: { score: 90, rating: "Good", recorded_year: 2024 }
		}
	};
	Object.defineProperty(mapObject, "contentDocument", { value: svgDom.window.document });
	window.getRankingYears = () => [2024, 2023, 2022];
	window.getCountry = async () => ({ region: "Test region" });
	window.getClimateRecord = (code, year) => records[code]?.[year] || null;
	window.getMapImpactCategory = climate => {
		if (!climate) return null;
		if (climate.rating === "Poor") return "bad";
		if (climate.rating === "Good") return "good";
		if (climate.rating === "Fair") return Number(climate.score) < 50 ? "not-good" : "okay";
		return null;
	};
	window.cfLanguage = { code: "en", translate: text => text };
	window.eval(script);
	window.startMap();
	mapObject.dispatchEvent(new window.Event("load"));
	await new Promise(resolve => setImmediate(resolve));

	const document = window.document;
	const alpha = svgDom.window.document.getElementById("aa");
	const bad = document.querySelector('input[value="bad"]');
	const okay = document.querySelector('input[value="okay"]');
	const slider = document.getElementById("map-year-slider");
	const selectImpact = input => {
		input.checked = true;
		input.dispatchEvent(new window.Event("change", { bubbles: true }));
	};

	assert.equal(slider.min, "2022");
	assert.equal(slider.max, "2024");
	selectImpact(bad);
	assert.equal(alpha.getAttribute("data-impact-highlight"), "bad");
	assert.match(alpha.style.getPropertyValue("fill"), /#cf-impact-bad/);

	slider.value = "2023";
	slider.dispatchEvent(new window.Event("input", { bubbles: true }));
	assert.equal(document.getElementById("cf-map-year-value").value, "2023");
	assert.equal(alpha.hasAttribute("data-impact-highlight"), false);
	selectImpact(okay);
	assert.equal(alpha.getAttribute("data-impact-highlight"), "okay");
	assert.match(alpha.getAttribute("aria-label"), /2023 CO₂ emission score 70/);

	slider.value = "2022";
	slider.dispatchEvent(new window.Event("input", { bubbles: true }));
	assert.equal(alpha.hasAttribute("data-impact-highlight"), false);
	assert.equal(alpha.style.getPropertyValue("fill"), "");
	assert.match(alpha.getAttribute("aria-label"), /score not available/);
	assert.match(document.getElementById("cf-impact-status").textContent, /2 map areas have no rating/);

	window.close();
	svgDom.window.close();
});
