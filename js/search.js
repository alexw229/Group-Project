// Country search and navigation. Uses the original climate dataset and world SVG.
// No country names are hard-coded here; only countries on the map are listed.
const searchForm = typeof document === "undefined" ? null : document.querySelector('form[role="search"]');
const searchInput = typeof document === "undefined" ? null : document.getElementById("site-search");
const searchMessage = typeof document === "undefined" ? null : document.getElementById("search-message");
const suggestionList = typeof document === "undefined" ? null : document.getElementById("country-suggestions");

function normalise(text) {
    return String(text || "").trim().toLowerCase();
}

function findCountryByName(countries, text) {
    const query = normalise(text);
    return countries.find(country => normalise(country.countryName) === query);
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { findCountryByName };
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
            const result = findCountryByName(countries, query);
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

const countryMenu = typeof document === "undefined" ? null : document.querySelector(".cf-country-menu");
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

if (typeof document !== "undefined" && typeof getCountryList === "function") loadCountryNavigation();
