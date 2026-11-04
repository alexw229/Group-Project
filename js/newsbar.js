// ClimaFlo homepage: text-only featured stories carousel.
// These are sample climate topics, not a connection to a live news feed.
(() => {
    const carousel = document.getElementById("cf-carousel");
    if (!carousel) return; // Other pages do not use the carousel.

    const slides = [...carousel.querySelectorAll(".cf-slide")];
    const previous = document.getElementById("cf-prev");
    const next = document.getElementById("cf-next");
    const pause = document.getElementById("cf-pause");
    const count = document.getElementById("cf-count");

    if (!slides.length || !previous || !next || !pause || !count) return;

    let active = 0;
    let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let autoAdvance = null;

    function showSlide(index) {
        active = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            slide.hidden = i !== active;
        });
        count.textContent = `${active + 1} / ${slides.length}`;
    }

    function setPaused(value) {
        paused = value;
        pause.textContent = paused ? "Play" : "Pause";
        pause.setAttribute("aria-pressed", String(paused));
        clearInterval(autoAdvance);
        autoAdvance = null;
        if (!paused) {
            autoAdvance = window.setInterval(() => showSlide(active + 1), 7000);
        }
    }

    previous.addEventListener("click", () => showSlide(active - 1));
    next.addEventListener("click", () => showSlide(active + 1));
    pause.addEventListener("click", () => setPaused(!paused));

    // Pause automatic changes while reading the carousel or using its controls.
    const newsPanel = carousel.closest(".cf-news");
    if (newsPanel) {
        newsPanel.addEventListener("mouseenter", () => clearInterval(autoAdvance));
        newsPanel.addEventListener("mouseleave", () => {
            if (!paused) setPaused(false);
        });
        newsPanel.addEventListener("focusin", () => clearInterval(autoAdvance));
        newsPanel.addEventListener("focusout", event => {
            if (!newsPanel.contains(event.relatedTarget) && !paused) setPaused(false);
        });
    }

    showSlide(0);
    setPaused(paused);
})();
