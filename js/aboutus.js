const aboutSections = document.querySelectorAll("#AboutUsPage .team");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (aboutSections.length && !reduceMotion) {
    const revealSection = section => {
        section.classList.remove("is-reveal-pending");
        section.classList.add("is-revealed");
    };
    const revealTriggers = new Map();
    aboutSections.forEach(section => {
        section.classList.add("is-reveal-pending");
        revealTriggers.set(section.querySelector("img") || section, section);
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const section = revealTriggers.get(entry.target);
                if (section) revealSection(section);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.8 });

        revealTriggers.forEach((section, trigger) => observer.observe(trigger));
    }

}