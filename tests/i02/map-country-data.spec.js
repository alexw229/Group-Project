const { expect, test } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const { parse } = require("csv-parse/sync");

const countryDataPath = path.resolve(__dirname, "../../database/clean/country_clean.csv");
const populationDataPath = path.resolve(__dirname, "../../database/clean/population_clean.csv");

function readCsv(filePath) {
    return parse(fs.readFileSync(filePath, "utf8"), {
        bom: true,
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
}

function expectedCountryData(countryCode) {
    const country = readCsv(countryDataPath).find(
        record => record.iso2.toLowerCase() === countryCode
    );
    if (!country) {
        throw new Error(`No country record for ${countryCode} in ${countryDataPath}`);
    }

    const populationRecords = readCsv(populationDataPath)
        .filter(record => (
            record.iso_code === country.iso_code
            && record.population != null
            && record.population !== ""
        ))
        .map(record => ({
            year: Number(record.recorded_year),
            population: Number(record.population)
        }))
        .filter(record => Number.isInteger(record.year) && Number.isFinite(record.population));
    const population = populationRecords.reduce((latest, record) => (
        !latest || record.year > latest.year ? record : latest
    ), null);

    if (!population) {
        throw new Error(`No population data for ${country.name} in ${populationDataPath}`);
    }

    return {
        name: country.name,
        capital: country.capital,
        region: country.region,
        population,
        formattedPopulation: new Intl.NumberFormat("en-GB").format(population.population)
    };
}

async function clickCountry(page, countryCode) {
    const map = page.locator("#world-map");
    await expect.poll(() => map.evaluate((element, code) => (
        element.contentDocument?.getElementById(code)?.classList.contains("map-country") || false
    ), countryCode)).toBe(true);

    // Click the real SVG path inside the <object>, which Playwright cannot frame-locate.
    await map.evaluate((element, code) => {
        const path = element.contentDocument?.getElementById(code);
        if (!path) throw new Error(`Could not find SVG country path ${code}`);
        const view = element.contentDocument.defaultView;
        path.dispatchEvent(new view.MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            view
        }));
    }, countryCode);
    await expect(page).toHaveURL(
        new RegExp(`/HTML/countryinfo\\.html\\?code=${countryCode}$`)
    );
}

async function captureProfile(page, countryCode, expected, testInfo) {
    await expect(page.locator("#country-name")).toHaveText(expected.name);
    await expect(page.locator("#CountryInfo")).toBeVisible();

    const actual = {
        url: page.url(),
        name: (await page.locator("#country-name").textContent()).trim(),
        capital: await page.locator("#country-capital").innerText(),
        region: await page.locator("#country-region").innerText(),
        population: await page.locator("#country-population").innerText()
    };
    const screenshotPath = testInfo.outputPath(`${countryCode}-country-profile.png`);
    const evidence = {
        countryCode,
        source: "database/clean/population_clean.csv",
        expectedPopulationYear: expected.population.year,
        expectedPopulationRaw: expected.population.population,
        expectedPopulation: expected.formattedPopulation,
        actualPopulation: actual.population,
        ...actual,
        screenshot: screenshotPath
    };
    const evidencePath = testInfo.outputPath(`${countryCode}-country-profile.json`);

    await page.screenshot({ path: screenshotPath, fullPage: true });
    fs.writeFileSync(evidencePath, JSON.stringify(evidence, null, 2));
    await testInfo.attach(`${countryCode}-profile-evidence`, {
        path: evidencePath,
        contentType: "application/json"
    });
    await testInfo.attach(`${countryCode}-country-profile`, {
        path: screenshotPath,
        contentType: "image/png"
    });
    console.log(`[I02] ${JSON.stringify(evidence)}`);

    expect(actual.name).toBe(expected.name);
    expect(actual.capital).toBe(expected.capital);
    expect(actual.region).toBe(expected.region);
    expect(actual.population).toBe(expected.formattedPopulation);
    return actual;
}

test.beforeEach(async ({ page }) => {
    await page.route("https://cdn.jsdelivr.net/**", route => route.abort());
});

test("Canada map selection displays its saved country profile data", async ({ page }, testInfo) => {
    const expected = expectedCountryData("ca");
    await page.goto("/HTML/Mainpage.html");
    await clickCountry(page, "ca");

    await captureProfile(page, "ca", expected, testInfo);
});

test("Japan map selection displays Japan data instead of the prior Canada profile", async ({ page }, testInfo) => {
    const canada = expectedCountryData("ca");
    const japan = expectedCountryData("jp");

    await page.goto("/HTML/Mainpage.html");
    await clickCountry(page, "ca");
    await expect(page.locator("#country-name")).toHaveText(canada.name);
    await expect(page.locator("#country-population")).toHaveText(canada.formattedPopulation);

    await page.goto("/HTML/Mainpage.html");
    await clickCountry(page, "jp");
    const actualJapan = await captureProfile(page, "jp", japan, testInfo);

    expect(actualJapan.population).not.toBe(canada.formattedPopulation);
    expect(actualJapan.name).not.toBe(canada.name);
    expect(actualJapan.capital).not.toBe(canada.capital);
});
