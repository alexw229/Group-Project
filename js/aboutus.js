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
        }, { threshold: 0.4 });

        revealTriggers.forEach((section, trigger) => observer.observe(trigger));
    }

    const revealVisibleSections = () => {
        revealTriggers.forEach((section, trigger) => {
            const bounds = trigger.getBoundingClientRect();
            if (bounds.top < window.innerHeight && bounds.bottom > 0) {
                revealSection(section);
            }
        });
    };

    let scrollCheckScheduled = false;
    const scheduleVisibleSectionCheck = () => {
        if (scrollCheckScheduled) return;

        scrollCheckScheduled = true;
        window.requestAnimationFrame(() => {
            scrollCheckScheduled = false;
            revealVisibleSections();
        });
    };

    window.addEventListener("scroll", scheduleVisibleSectionCheck, { passive: true });
    window.addEventListener("resize", scheduleVisibleSectionCheck);
    window.setTimeout(revealVisibleSections, 50);
}
