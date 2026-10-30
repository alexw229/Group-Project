const yearSelect = document.getElementById("ranking-year");
const rankingRows = document.getElementById("ranking-rows");
const rankingMessage = document.getElementById("ranking-message");

function renderRankings(year) {
	rankingRows.replaceChildren();

	const rankings = getRankings(year);
	for (const country of rankings) {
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
		row.append(rankCell, countryCell, scoreCell, ratingCell);
		rankingRows.appendChild(row);
	}

	rankingMessage.textContent = rankings.length
		? `${rankings.length} countries ranked for ${year}.`
		: `No rankings available for ${year}.`;
}

function loadRankings() {
	const years = getRankingYears();
	if (!years.length) {
		rankingMessage.textContent = "No climate rankings are available.";
		yearSelect.disabled = true;
		return;
	}

	for (const year of years) {
		const option = document.createElement("option");
		option.value = year;
		option.textContent = year;
		yearSelect.appendChild(option);
	}

	yearSelect.addEventListener("change", () => renderRankings(yearSelect.value));
	renderRankings(yearSelect.value);
}

try {
	loadRankings();
} catch (error) {
	console.error("Couldn't load country rankings:", error);
	rankingMessage.textContent = "Rankings could not be loaded.";
}
