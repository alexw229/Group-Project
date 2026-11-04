// Country search and navigation. Uses the original climate dataset and world SVG.
// No country names are hard-coded here; only countries on the map are listed.
const searchForm = document.querySelector('form[role="search"]');
const searchInput = document.getElementById("site-search");
const searchMessage = document.getElementById("search-message");
const suggestionList = document.getElementById("country-suggestions");

function normalise(text) {
    return String(text || "").trim().toLowerCase();
}

async function getMappedCountries() {
    const countries = await getCountryList();
    const response = await fetch("../assets/world.svg");
    if (!response.ok) throw new Error("Could not load the world map countries");

    const svgText = await response.text();
    const svg = new DOMParser().parseFromString(svgText, "image/svg+xml");
    if (svg.querySelector("parsererror")) throw new Error("Could not read world.svg");

    const codes = new Set([...svg.querySelectorAll("path[id]")]
        .filter(path => !path.closest("defs, clipPath, mask, pattern, marker, symbol"))
        .map(path => path.id.toLowerCase()));

    return countries.filter(country => codes.has(country.countryCode.toLowerCase()));
}

async function loadCountryNavigation() {
    const menu = document.getElementById("cf-country-dropdown");
    if (!menu && !suggestionList && !searchForm) return;
    try {
        const countries = await getMappedCountries();
        if (suggestionList) {
            const options = countries.map(country => {
                const option = document.createElement("option");
                option.value = country.countryName;
                return option;
            });
            suggestionList.replaceChildren(...options);
        }

        if (menu) {
            const heading = document.createElement("p");
            heading.className = "cf-dropdown-status";
            heading.textContent = `${countries.length} countries · A–Z`;
            const links = countries.map(country => {
                const link = document.createElement("a");
                link.href = `countryinfo.html?code=${encodeURIComponent(country.countryCode)}`;
                link.textContent = country.countryName;
                return link;
            });
            menu.replaceChildren(heading, ...links);
        }
    } catch (error) {
        console.error("Country navigation unavailable:", error);
        if (menu) menu.textContent = "Country list unavailable. Open via Live Server.";
        if (searchMessage) searchMessage.textContent = "Country search unavailable.";
    }
}

if (searchForm && searchInput) {
    searchForm.addEventListener("submit", async event => {
        event.preventDefault();
        const query = normalise(searchInput.value);
        if (!query) return;
        try {
            const countries = await getMappedCountries();
            const result = countries.find(country => normalise(country.countryName) === query);
            if (result) {
                window.location.href = `countryinfo.html?code=${encodeURIComponent(result.countryCode)}`;
            } else if (searchMessage) {
                searchMessage.textContent = `No supported country called "${searchInput.value.trim()}"`;
            }
        } catch (error) {
            if (searchMessage) searchMessage.textContent = "Search unavailable. Open via Live Server.";
        }
    });
    searchInput.addEventListener("input", () => {
        if (searchMessage) searchMessage.textContent = "";
    });
}

const countryMenu = document.querySelector(".cf-country-menu");
if (countryMenu) {
    countryMenu.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            countryMenu.open = false;
            countryMenu.querySelector("summary")?.focus();
        }
    });
    document.addEventListener("click", event => {
        if (!countryMenu.contains(event.target)) countryMenu.open = false;
    });
}

if (typeof getCountryList === "function") loadCountryNavigation();
