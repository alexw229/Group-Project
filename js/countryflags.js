const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const innertext = "Error: Country Unavalible. \n Please select another flag.";

async function gotoCountryPage(code) {
    if (!code) return;
     const country = await getCountryList();
     const result = country.find(c => c.countryCode.toLowerCase() === code.toLowerCase());
     if (result) {
        window.location.href = `countryinfo.html?code=${encodeURIComponent(code)}`;
     }
     else {
        // Alert boxes aren't part of the page, so translate the message here (js/a11y.js language setting).
        alert(window.cfLanguage ? window.cfLanguage.translate(innertext) : innertext);
    }
}

async function initializeCountryFlags() {
    if (typeof getCountryList !== "function") {
        console.error("Country data is unavailable.");
        return;
    }

    try {
        const countries = await getCountryList();
        const countriesByCode = new Map(countries.map(country => [
            country.countryCode.toLowerCase(),
            country.countryName
        ]));

        document.querySelectorAll(".Cimg").forEach(img => {
            const code = img.dataset.countryCode?.toLowerCase();
            const countryName = code ? countriesByCode.get(code) : null;
            if (!countryName) {
                img.remove();
                return;
            }

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "flag-btn";
            btn.dataset.countryCode = code;

            const nameLabel = document.createElement("span");
            nameLabel.className = "country-name";
            nameLabel.textContent = countryName;
            btn.setAttribute("aria-label", countryName);
            // The HTML alt text has the English name; use the name in the chosen language instead.
            img.alt = `Flag of ${countryName}`;

            img.replaceWith(btn);
            btn.appendChild(img);
            btn.appendChild(nameLabel);

            btn.addEventListener("click", () => gotoCountryPage(code));
        });

        const flagButtons = document.querySelectorAll("#MainPage .flag-btn");
        if (flagButtons.length && !reduceMotion) {
            const revealButton = button => {
                button.classList.remove("is-reveal-pending");
                button.classList.add("is-revealed");
            };

            if ("IntersectionObserver" in window) {
                const observer = new IntersectionObserver(entries => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) return;
                        revealButton(entry.target);
                        observer.unobserve(entry.target);
                    });
                }, { threshold: 0.5 });

                flagButtons.forEach(button => {
                    button.classList.add("is-reveal-pending");
                    observer.observe(button);
                });
            } else {
                flagButtons.forEach(revealButton);
            }
        }
    } catch (error) {
        console.error("Could not load available country flags.", error);
    }
}

initializeCountryFlags();
