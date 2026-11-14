const { expect, test } = require("@playwright/test");

const mapSelector = "#world-map";
const tooltipSelector = "#tool-tip";
const highlightedFill = "rgb(168, 199, 123)";

async function expectedPathIds(page) {
    return page.evaluate(async () => {
        const svgUrl = new URL("../assets/world.svg", window.location.href);
        const response = await fetch(svgUrl);
        if (!response.ok) throw new Error(`Could not load world.svg: ${response.status}`);

        const source = new DOMParser().parseFromString(
            await response.text(),
            "image/svg+xml"
        );
        if (source.querySelector("parsererror")) throw new Error("Could not parse world.svg");

        return [...source.querySelectorAll("path[id]")]
            .filter(path => !path.closest("defs, clipPath, mask, pattern, marker, symbol"))
            .map(path => path.id.toLowerCase());
    });
}

async function countrySamples(page, pathIds) {
    return page.evaluate(ids => {
        const data = window.CLIMATE_DATA;
        const names = new Intl.DisplayNames(["en"], { type: "region" });

        const countries = ids.map((id, index) => {
            const country = data.country.find(
                record => record.iso2.toLowerCase() === id
            );
            if (!country) return null;

            const population = data.population
                .filter(record => (
                    record.iso_code === country.iso_code
                    && record.population != null
                ))
                .reduce((latest, record) => (
                    !latest || Number(record.recorded_year) > Number(latest.recorded_year)
                        ? record
                        : latest
                ), null);

            if (!population) return null;

            return {
                id,
                index,
                popupName: names.of(id.toUpperCase()) || country.name,
                countryName: country.name,
                population: Number(population.population).toLocaleString("en-GB")
            };
        }).filter(Boolean);

        if (!countries.length) throw new Error("No mapped countries have population data");

        const positions = [0, Math.floor((countries.length - 1) / 2), countries.length - 1];
        return positions.map(position => countries[position]);
    }, pathIds);
}

async function mapReady(page) {
    await page.waitForFunction(selector => {
        const map = document.querySelector(selector);
        return Boolean(map?.contentDocument?.querySelector('path.map-country[tabindex="0"]'));
    }, mapSelector);
}

async function focusedCountry(page) {
    return page.evaluate(selector => {
        const map = document.querySelector(selector);
        const path = map?.contentDocument?.activeElement;
        if (!path?.matches?.("path.map-country")) return null;

        const style = map.contentDocument.defaultView.getComputedStyle(path);
        return {
            id: path.id.toLowerCase(),
            fill: style.fill,
            stroke: style.stroke,
            strokeWidth: style.strokeWidth
        };
    }, mapSelector);
}

async function focusState(page, id) {
    return page.evaluate(({ selector, countryId }) => {
        const map = document.querySelector(selector);
        const path = map?.contentDocument?.getElementById(countryId);
        if (!path) return null;

        const style = map.contentDocument.defaultView.getComputedStyle(path);
        return {
            focused: path.matches(":focus"),
            fill: style.fill,
            stroke: style.stroke,
            strokeWidth: style.strokeWidth
        };
    }, { selector: mapSelector, countryId: id });
}

async function tabUntilCountry(page) {
    const pageFocus = [];
    for (let attempt = 0; attempt < 40; attempt++) {
        await page.keyboard.press("Tab");
        const state = await page.evaluate(selector => {
            const map = document.querySelector(selector);
            const path = map?.contentDocument?.activeElement;
            if (path?.matches?.("path.map-country")) {
                return { countryId: path.id.toLowerCase() };
            }

            const element = document.activeElement;
            return {
                id: element.id,
                tag: element.tagName,
                label: (
                    element.getAttribute("aria-label")
                    || element.textContent
                    || ""
                ).trim()
            };
        }, mapSelector);

        if (state.countryId) return { countryId: state.countryId, pageFocus };
        pageFocus.push(state);
    }

    throw new Error("Tab did not reach a country path on the map");
}

async function expectPopup(page, country) {
    const tooltip = page.locator(tooltipSelector);
    await expect(tooltip).toBeVisible();
    await expect.poll(() => tooltip.textContent()).toContain(`Population: ${country.population}`);
    const text = await tooltip.textContent();
    expect(text.split("\n")[0]).toBe(country.popupName);
}

async function tabToCountryIndex(page, pathIds, startIndex, targetIndex) {
    for (let index = startIndex + 1; index <= targetIndex; index++) {
        await page.keyboard.press("Tab");
        const focused = await focusedCountry(page);
        expect(focused?.id).toBe(pathIds[index]);
    }
}

test.beforeEach(async ({ page }) => {
    await page.goto("/HTML/Mainpage.html");
    await mapReady(page);
});

test("Tab follows world.svg order and moves the focus highlight", async ({ page }) => {
    const pathIds = await expectedPathIds(page);
    const first = await tabUntilCountry(page);

    expect(pathIds.length).toBeGreaterThan(0);
    expect(first.countryId).toBe(pathIds[0]);
    expect(first.pageFocus.some(item => item.tag === "SUMMARY" && item.label === "Countries")).toBe(true);
    expect(first.pageFocus.some(item => item.id === "site-search")).toBe(true);
    expect(first.pageFocus.some(item => item.tag === "BUTTON" && item.label === "Search")).toBe(true);

    let previousId;
    for (let index = 0; index < pathIds.length; index++) {
        if (index > 0) await page.keyboard.press("Tab");

        const focused = await focusedCountry(page);
        expect(focused?.id).toBe(pathIds[index]);
        expect(focused.fill).toBe(highlightedFill);
        expect(focused.stroke).toBe("rgb(0, 0, 0)");
        expect(focused.strokeWidth).toBe("2px");

        if (previousId) {
            const previous = await focusState(page, previousId);
            expect(previous.focused).toBe(false);
            expect(previous.fill).not.toBe(highlightedFill);
            expect(previous.strokeWidth).not.toBe("2px");
        }

        previousId = focused.id;
    }
});

test("country popup shows the right name and population at different SVG positions", async ({ page }) => {
    const pathIds = await expectedPathIds(page);
    const samples = await countrySamples(page, pathIds);
    const first = await tabUntilCountry(page);
    expect(first.countryId).toBe(pathIds[0]);

    let currentIndex = 0;
    for (const country of samples) {
        await tabToCountryIndex(page, pathIds, currentIndex, country.index);
        currentIndex = country.index;

        const focused = await focusedCountry(page);
        expect(focused?.id).toBe(country.id);
        await expectPopup(page, country);
    }

    expect(new Set(samples.map(country => country.index)).size).toBe(3);
});

test("Enter opens information for the focused country", async ({ page }) => {
    await page.route("https://cdn.jsdelivr.net/**", route => route.abort());
    const pathIds = await expectedPathIds(page);
    const [, country] = await countrySamples(page, pathIds);
    const targetIndex = pathIds.indexOf(country.id);
    const first = await tabUntilCountry(page);
    expect(first.countryId).toBe(pathIds[0]);

    await tabToCountryIndex(page, pathIds, 0, targetIndex);
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(new RegExp(`/HTML/countryinfo\\.html\\?code=${country.id}$`));
    await expect(page.locator("#country-name")).toHaveText(country.countryName);
    await expect(page.locator("#country-population")).toHaveText(country.population);
});

test("Escape hides the country popup without removing focus", async ({ page }) => {
    const pathIds = await expectedPathIds(page);
    const [country] = await countrySamples(page, pathIds);
    const first = await tabUntilCountry(page);
    expect(first.countryId).toBe(pathIds[0]);
    await tabToCountryIndex(page, pathIds, 0, country.index);

    await expectPopup(page, country);
    await page.keyboard.press("Escape");

    await expect(page.locator(tooltipSelector)).toBeHidden();
    const focused = await focusedCountry(page);
    expect(focused?.id).toBe(country.id);
    expect(focused.fill).toBe(highlightedFill);
});

test("reload restores keyboard focus, highlighting and the country popup", async ({ page }) => {
    const pathIds = await expectedPathIds(page);
    const [country] = await countrySamples(page, pathIds);
    const first = await tabUntilCountry(page);
    expect(first.countryId).toBe(pathIds[0]);
    await tabToCountryIndex(page, pathIds, 0, country.index);
    await expectPopup(page, country);

    const response = await page.reload();
    expect(response?.ok()).toBe(true);
    await mapReady(page);

    const reloadedFirst = await tabUntilCountry(page);
    expect(reloadedFirst.countryId).toBe(pathIds[0]);
    await tabToCountryIndex(page, pathIds, 0, country.index);
    const focused = await focusedCountry(page);
    expect(focused?.fill).toBe(highlightedFill);
    await expectPopup(page, country);
});
