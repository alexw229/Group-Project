const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const innertext = "Error: Country Unavalible. \n Please select another flag.";

async function gotoCountryPage(code) {
    if (!code) return;
     country = await getCountryList()
     const result = country.find(c => c.countryCode.toLowerCase() === code.toLowerCase());
     if (result) {
        window.location.href = `countryinfo.html?code=${encodeURIComponent(code)}`;
     }
     else {
        alert(innertext);
    }
}

document.querySelectorAll(".Cimg").forEach(img => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flag-btn";
    btn.dataset.countryCode = img.dataset.countryCode;

    const countryName = img.alt.replace(/^Flag of\s+/i, "");
    const nameLabel = document.createElement("span");
    nameLabel.className = "country-name";
    nameLabel.textContent = countryName;
    btn.setAttribute("aria-label", countryName);

    img.replaceWith(btn);
    btn.appendChild(img);
    btn.appendChild(nameLabel);

    btn.addEventListener("click", () => gotoCountryPage(btn.dataset.countryCode));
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

if (typeof getCountryList === "function") {
    getCountryList().then(countries => {
        const namesByCode = new Map(countries.map(country => [
            country.countryCode.toLowerCase(),
            country.countryName
        ]));

        document.querySelectorAll(".flag-btn").forEach(btn => {
            const countryName = namesByCode.get(btn.dataset.countryCode.toLowerCase());
            if (!countryName) return;

            const nameLabel = btn.querySelector(".country-name");
            if (nameLabel) nameLabel.textContent = countryName;
            btn.setAttribute("aria-label", countryName);
        });
    }).catch(error => {
        console.error("Could not add country names to flags.", error);
    });
}
