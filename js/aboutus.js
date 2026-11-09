const aboutSections = document.querySelectorAll("#AboutUsPage .team");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (aboutSections.length && !reduceMotion) {
    const revealSection = section => {
        section.classList.remove("is-reveal-pending");
        section.classList.add("is-revealed");
    };
    aboutSections.forEach(section => {
        section.classList.add("is-reveal-pending");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                revealSection(entry.target);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1 });

        aboutSections.forEach(section => observer.observe(section));
    }

    const revealVisibleSections = () => {
        aboutSections.forEach(section => {
            const bounds = section.getBoundingClientRect();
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
