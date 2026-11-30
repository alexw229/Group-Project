// Denver Hepburn – country dropdown and search contribution; includes subsequent group edits.
// Country search and navigation. Uses the original climate dataset and world SVG.
// No country names are hard-coded here; only countries on the map are listed.
const searchForm = document.querySelector('form[role="search"]');
const searchInput = document.getElementById("site-search");
const searchMessage = document.getElementById("search-message");
const suggestionList = document.getElementById("country-suggestions");

function normalise(text) {
    return String(text || "").trim().toLowerCase();
}

let mappedCountriesPromise;

// Denver Hepburn – cache mapped countries for search and dropdown.
function loadMappedCountries() {
    if (!mappedCountriesPromise) {
        mappedCountriesPromise = getMappedCountries().catch(error => {
            mappedCountriesPromise = undefined;
            throw error;
        });
    }
    return mappedCountriesPromise;
}

// Denver Hepburn – populate country navigation; shared search code.
async function loadCountryNavigation() {
    const menu = document.getElementById("cf-country-dropdown");
    if (!menu && !suggestionList && !searchForm) return;
    try {
        const countries = await loadMappedCountries();
        // Denver Hepburn – country search suggestions (shared).
        if (suggestionList) {
            const options = countries.map(country => {
                const option = document.createElement("option");
                option.value = country.countryName;
                return option;
            });
            suggestionList.replaceChildren(...options);
        }

        // Denver Hepburn – country dropdown links (shared).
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

// Denver Hepburn – country search and matching contribution (shared).
if (searchForm && searchInput) {
    searchForm.addEventListener("submit", async event => {
        event.preventDefault();
        const query = normalise(searchInput.value);
        if (!query) return;
        try {
            const countries = await loadMappedCountries();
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
