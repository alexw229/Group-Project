const yearSelect = document.getElementById("ranking-year");
const rankingRows = document.getElementById("ranking-rows");
const rankingMessage = document.getElementById("ranking-message");
const sortMenu = document.getElementById("ranking-sort");
const sortOptions = [...sortMenu.querySelectorAll("input[type='checkbox']")];
const filterMenu = document.getElementById("ranking-filter");
const filterSummary = filterMenu.querySelector("summary");
const regionFilters = document.getElementById("region-filters");
const ratingFilters = document.getElementById("rating-filters");
const scoreSlider = document.getElementById("score-slider");
const scoreLow = document.getElementById("score-low");
const scoreHigh = document.getElementById("score-high");
const scoreRangeLabel = document.getElementById("score-range-label");
const clearFiltersButton = document.getElementById("clear-filters");



const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let rowObserver = null;

function revealRankingRows() {
	if (reduceMotion || !("IntersectionObserver" in window)) return;

	// Stop watching the old rows from the previous render
	if (rowObserver) rowObserver.disconnect();

	rowObserver = new IntersectionObserver(entries => {
		const visible = entries.filter(entry => entry.isIntersecting);
		visible.forEach((entry, i) => {
			entry.target.style.transitionDelay = `${Math.min(i, 15) * 0.04}s`;
			entry.target.classList.remove("is-reveal-pending");
			entry.target.classList.add("is-revealed");
			rowObserver.unobserve(entry.target);
		});
	}, { threshold: 0.1 });

	rankingRows.querySelectorAll("tr").forEach(row => {
		row.classList.add("is-reveal-pending");
		rowObserver.observe(row);
	});
}




const sortComparators = {
	"score-desc": (a, b) => a.rank - b.rank,
	"score-asc": (a, b) => b.rank - a.rank,
	"name-asc": (a, b) => a.countryName.localeCompare(b.countryName, window.cfLanguage?.locale),
	"name-desc": (a, b) => b.countryName.localeCompare(a.countryName, window.cfLanguage?.locale)
};

let regionsActive = false;

function tickedValues(container) {
	return [...container.querySelectorAll("input:checked")].map(input => input.value);
}

function setSort(value) {
	for (const option of sortOptions) {
		option.checked = option.value === value;
	}
}

function filterRankings(rankings) {
	const regions = tickedValues(regionFilters);
	const ratings = tickedValues(ratingFilters);
	const low = Number(scoreLow.value);
	const high = Number(scoreHigh.value);

	return rankings.filter(country =>
		(!regions.length || regions.includes(country.region)) &&
		(!ratings.length || ratings.includes(country.rating)) &&
		country.score >= low &&
		country.score <= high
	);
}

function createRegionRow(region) {
	const row = document.createElement("tr");
	const heading = document.createElement("th");

	row.className = "region-row";
	heading.colSpan = 4;
	heading.scope = "colgroup";
	heading.textContent = region;
	row.appendChild(heading);
	return row;
}

function renderRankings(year) {
	rankingRows.replaceChildren();

	const rankings = getRankings(year);
	const visible = filterRankings(rankings);
	const selectedSort = sortOptions.find(option => option.checked).value;
	visible.sort(sortComparators[selectedSort]);

	// Array.sort is stable, so the chosen order is kept inside each region group.
	if (regionsActive) {
		visible.sort((a, b) => a.region.localeCompare(b.region));
	}

	let currentRegion = null;
	for (const country of visible) {
		if (regionsActive && country.region !== currentRegion) {
			currentRegion = country.region;
			rankingRows.appendChild(createRegionRow(currentRegion));
		}

		const row = document.createElement("tr");
		const rankCell = document.createElement("td");
		const countryCell = document.createElement("td");
		const scoreCell = document.createElement("td");
		const ratingCell = document.createElement("td");
		const link = document.createElement("a");

		rankCell.textContent = country.rank;
		link.href = `countryinfo.html?code=${encodeURIComponent(country.countryCode)}`;
		link.textContent = country.countryName;
		countryCell.appendChild(link);
		scoreCell.textContent = `${country.score}/100`;
		ratingCell.textContent = country.rating;
		ratingCell.classList.add(`rating-${country.rating.toLowerCase()}`);
		row.append(rankCell, countryCell, scoreCell, ratingCell);
		rankingRows.appendChild(row);
		
	}
	revealRankingRows();

	if (!rankings.length) {
		rankingMessage.textContent = `No rankings available for ${year}.`;
	} else if (!visible.length) {
		rankingMessage.textContent = `No countries match these filters for ${year}.`;
	} else if (visible.length < rankings.length) {
		rankingMessage.textContent = `Showing ${visible.length} of ${rankings.length} countries for ${year}.`;
	} else {
		rankingMessage.textContent = `${rankings.length} countries ranked for ${year}.`;
	}
}

function updateScoreSlider() {
	const low = Number(scoreLow.value);
	const high = Number(scoreHigh.value);

	scoreRangeLabel.textContent = `${low} to ${high}`;
	scoreSlider.style.setProperty("--low", low);
	scoreSlider.style.setProperty("--high", high);

	// When both handles sit together at the top, the low one must be on top to stay draggable.
	scoreLow.style.zIndex = low > 50 ? 2 : 1;
}

function updateFilterSummary() {
	const scoreFiltered = scoreLow.value !== scoreLow.min || scoreHigh.value !== scoreHigh.max;
	const activeCount = tickedValues(regionFilters).length + tickedValues(ratingFilters).length + (scoreFiltered ? 1 : 0);
	filterSummary.textContent = activeCount ? `Filter (${activeCount})` : "Filter";
}

function applyFilters() {
	// Region groups start in alphabetical order, and leaving them returns to the default sort.
	const regionsTicked = tickedValues(regionFilters).length > 0;
	if (regionsTicked !== regionsActive) {
		regionsActive = regionsTicked;
		setSort(regionsActive ? "name-asc" : sortOptions[0].value);
	}

	updateScoreSlider();
	updateFilterSummary();
	renderRankings(yearSelect.value);
}

function addRegionFilters() {
	const regions = [...new Set(getRankings(yearSelect.value).map(country => country.region))]
		.sort((a, b) => a.localeCompare(b));

	for (const region of regions) {
		const label = document.createElement("label");
		const input = document.createElement("input");

		input.type = "checkbox";
		input.value = region;
		label.append(input, ` ${region}`);
		regionFilters.appendChild(label);
	}
}

function loadRankings() {
	const years = getRankingYears();
	if (!years.length) {
		rankingMessage.textContent = "No climate rankings are available.";
		yearSelect.disabled = true;
		sortMenu.hidden = true;
		filterMenu.hidden = true;
		return;
	}

	for (const year of years) {
		const option = document.createElement("option");
		option.value = year;
		option.textContent = year;
		yearSelect.appendChild(option);
	}

	addRegionFilters();
	updateScoreSlider();

	yearSelect.addEventListener("change", () => renderRankings(yearSelect.value));

	// Only one sort can apply at a time, so unticking the current one returns to the default.
	sortMenu.addEventListener("change", event => {
		setSort(event.target.checked ? event.target.value : sortOptions[0].value);
		sortMenu.open = false;
		renderRankings(yearSelect.value);
	});

	// The two score handles stop at each other so the low one can't pass the high one.
	scoreLow.addEventListener("input", () => {
		scoreLow.value = Math.min(Number(scoreLow.value), Number(scoreHigh.value));
	});
	scoreHigh.addEventListener("input", () => {
		scoreHigh.value = Math.max(Number(scoreHigh.value), Number(scoreLow.value));
	});

	filterMenu.addEventListener("input", applyFilters);

	clearFiltersButton.addEventListener("click", () => {
		for (const input of filterMenu.querySelectorAll("input:checked")) {
			input.checked = false;
		}
		scoreLow.value = scoreLow.min;
		scoreHigh.value = scoreHigh.max;
		applyFilters();
	});

	document.addEventListener("click", event => {
		if (!sortMenu.contains(event.target)) sortMenu.open = false;
		if (!filterMenu.contains(event.target)) filterMenu.open = false;
	});

	renderRankings(yearSelect.value);
}

try {
	loadRankings();
} catch (error) {
	console.error("Couldn't load country rankings:", error);
	rankingMessage.textContent = "Rankings could not be loaded.";
}
