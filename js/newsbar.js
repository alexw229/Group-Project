// ClimaFlo carousel: read only the articles defined in HTML/newspage.html.
// Updating the cards on the News page also updates the homepage carousel.
// Each story links to the article URL in its News-page title link.
(() => {
    const carousel = document.getElementById("cf-carousel");
    if (!carousel) return;

    const content = document.getElementById("cf-carousel-content");
    const status = document.getElementById("cf-news-status");
    const note = document.getElementById("cf-news-note");
    const retry = document.getElementById("cf-retry");
    const prev = document.getElementById("cf-prev");
    const next = document.getElementById("cf-next");
    const pause = document.getElementById("cf-pause");
    const count = document.getElementById("cf-count");
    const newsUrl = new URL("newspage.html", location.href);

    let stories = [];
    let current = 0;
    let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rotationTimer;
    const autoRotationMs = 7500;
    const sourceRefreshMs = 120000;

    async function readNewsPage() {
        // A cache bypass ensures the homepage picks up News-page edits on refresh.
        const response = await fetch(`${newsUrl.href}?updated=${Date.now()}`, {cache: "no-store"});
        if (!response.ok) throw new Error(`News page returned ${response.status}`);
        const newsDocument = new DOMParser().parseFromString(await response.text(), "text/html");
        const entries = [...newsDocument.querySelectorAll("#cf-news-list .cf-news-entry[id]")];
        if (!entries.length) throw new Error("No articles found on the News page");

        const items = entries.map(article => {
            const picture = article.querySelector("img.cf-news-image");
            const titleLink = article.querySelector(".cf-entry-title");
            const title = titleLink?.textContent.trim();
            if (!title) return null;
            const articleUrl = externalUrl(titleLink.getAttribute("href"));
            return {
                id: article.id,
                title,
                tag: article.dataset.tag || "Climate news",
                summary: article.querySelector(".cf-news-summary")?.textContent.trim() || "",
                image: picture ? new URL(picture.getAttribute("src"), newsUrl).href : "",
                alt: picture?.getAttribute("alt") || "Climate news illustration",
                credit: article.querySelector(".cf-image-credit")?.textContent.trim() || "Illustrative image",
                // Link straight to the publisher's article; fall back to the card on the News page.
                url: articleUrl || `${newsUrl.pathname}#${encodeURIComponent(article.id)}`,
                external: Boolean(articleUrl),
                source: article.dataset.source || "the original site"
            };
        }).filter(Boolean);
        if (!items.length) throw new Error("No valid News-page articles found");
        return items;
    }

    // Returns the full URL for an http(s) article link, or "" for "#anchors",
    // missing links, or anything else (e.g. javascript: URLs).
    function externalUrl(href) {
        if (!href || href.startsWith("#")) return "";
        try {
            const url = new URL(href, newsUrl);
            return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
        } catch {
            return "";
        }
    }

    function linkTo(anchor, story) {
        anchor.href = story.url;
        if (story.external) {
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
        }
    }

    function show(index) {
        if (!stories.length) return;
        current = (index + stories.length) % stories.length;
        const story = stories[current];
        const article = document.createElement("article");
        article.className = "cf-story";

        if (story.image) {
            const imageLink = document.createElement("a");
            imageLink.className = "cf-story-photo-link";
            linkTo(imageLink, story);
            // The title and "Read on" links below lead to the same article,
            // so keep this duplicate photo link out of the tab order and screen readers.
            imageLink.tabIndex = -1;
            imageLink.setAttribute("aria-hidden", "true");
            const imageBox = document.createElement("div");
            imageBox.className = "cf-news-image-box";
            const image = document.createElement("img");
            image.className = "cf-news-image";
            image.src = story.image;
            image.alt = story.alt;
            image.loading = "lazy";
            const credit = document.createElement("span");
            credit.className = "cf-image-credit";
            credit.textContent = story.credit;
            imageBox.append(image, credit);
            imageLink.appendChild(imageBox);
            article.appendChild(imageLink);
        }

        const tag = document.createElement("span");
        tag.className = "cf-story-tag";
        tag.textContent = story.tag;
        const heading = document.createElement("h3");
        const titleLink = document.createElement("a");
        titleLink.className = "cf-story-title-link";
        linkTo(titleLink, story);
        titleLink.textContent = story.title;
        heading.appendChild(titleLink);
        const summary = document.createElement("p");
        summary.textContent = story.summary;
        const link = document.createElement("a");
        link.className = "cf-story-link";
        linkTo(link, story);
        if (story.external) {
            const arrow = document.createElement("span");
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = " ↗";
            const newTab = document.createElement("span");
            newTab.className = "cf-visually-hidden";
            newTab.textContent = " (opens in a new tab)";
            link.append(`Read on ${story.source}`, arrow, newTab);
        } else {
            link.textContent = "Read on News page";
        }
        article.append(tag, heading, summary, link);
        content.replaceChildren(article);
        count.textContent = `${current + 1} / ${stories.length}`;
    }

    function stopRotation() {
        clearInterval(rotationTimer);
        rotationTimer = undefined;
    }
    function startRotation() {
        stopRotation();
        if (!paused && stories.length > 1 && !document.hidden) {
            rotationTimer = setInterval(() => show(current + 1), autoRotationMs);
        }
    }
    function setPaused(value) {
        paused = value;
        pause.textContent = paused ? "Play" : "Pause";
        pause.setAttribute("aria-pressed", String(paused));
        startRotation();
    }

    async function refreshStories() {
        try {
            const items = await readNewsPage();
            const selectedId = stories[current]?.id;
            stories = items;
            const matchingIndex = stories.findIndex(story => story.id === selectedId);
            current = matchingIndex >= 0 ? matchingIndex : 0;
            carousel.hidden = false;
            status.hidden = true;
            retry.hidden = true;
            note.textContent = "Synced from the News page every 2 minutes · Stories open on the publisher's site.";
            prev.disabled = next.disabled = stories.length < 2;
            show(current);
            startRotation();
        } catch (error) {
            console.error("News carousel:", error);
            // If a refresh fails, keep the last successfully loaded stories.
            if (!stories.length) {
                carousel.hidden = true;
                status.hidden = false;
                retry.hidden = false;
                status.textContent = "Could not load the News page. Run the project with Live Server, then try again.";
            } else {
                note.textContent = "Showing previously loaded stories. News page temporarily unavailable.";
            }
        }
    }

    prev.addEventListener("click", () => { show(current - 1); startRotation(); });
    next.addEventListener("click", () => { show(current + 1); startRotation(); });
    pause.addEventListener("click", () => setPaused(!paused));
    retry.addEventListener("click", refreshStories);
    document.addEventListener("visibilitychange", startRotation);
    carousel.addEventListener("mouseenter", stopRotation);
    carousel.addEventListener("mouseleave", startRotation);
    carousel.addEventListener("focusin", stopRotation);
    carousel.addEventListener("focusout", event => {
        if (!carousel.contains(event.relatedTarget)) startRotation();
    });

    setPaused(paused);
    refreshStories();
    setInterval(refreshStories, sourceRefreshMs);
})();
