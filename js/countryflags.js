const aboutSections = document.querySelectorAll("#MainPage .Cimg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const innertext = "Error: Country Unavalible. \n Please select another flag.";

if (aboutSections.length && !reduceMotion) {
    const revealSection = section => {
        section.classList.remove("is-reveal-pending");
        section.classList.add("is-revealed");
    };
    const revealTriggers = new Map();
    aboutSections.forEach(section => {
        section.classList.add("is-reveal-pending");
        revealTriggers.set(section, section);
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const section = revealTriggers.get(entry.target);
                if (section) revealSection(section);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        revealTriggers.forEach((section, trigger) => observer.observe(trigger));
    }

}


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
    img.replaceWith(btn);
    btn.appendChild(img);

    btn.addEventListener("click", () => gotoCountryPage(btn.dataset.countryCode));
});
