const { expect, test } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const { parse } = require("csv-parse/sync");

const countryDataPath = path.resolve(__dirname, "../../database/clean/country_clean.csv");
const emissionDataPath = path.resolve(__dirname, "../../database/clean/emission_clean.csv");
const notFoundHeading = "Country not found";

function readCsv(filePath) {
    return parse(fs.readFileSync(filePath, "utf8"), {
        bom: true,
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
}

function latestEmissionWithMissingLandUseCo2(countryCode) {
    const country = readCsv(countryDataPath).find(
        record => record.iso2.toLowerCase() === countryCode
    );
    if (!country) {
        throw new Error(`No country record for ${countryCode} in ${countryDataPath}`);
    }

    const emissionRecords = readCsv(emissionDataPath)
        .filter(record => record.iso_code === country.iso_code);
    const latest = emissionRecords.reduce((current, record) => (
        !current || Number(record.recorded_year) > Number(current.recorded_year)
            ? record
            : current
    ), null);

    if (!latest || (latest.land_use_co2 != null && latest.land_use_co2 !== "")) {
        throw new Error(`Latest land-use CO2 data is not missing for ${country.name}`);
    }
    if (latest.co2_total == null || latest.co2_total === ""
        || latest.co2_per_capita == null || latest.co2_per_capita === "") {
        throw new Error(`Other latest emissions data is unavailable for ${country.name}`);
    }

    return {
        country,
        record: latest,
        sourceRow: [
            latest.iso_code,
            latest.recorded_year,
            latest.co2_total,
            latest.co2_per_capita,
            latest.land_use_co2
        ].join(",")
    };
}

function collectPageErrors(page) {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    return errors;
}

async function waitForCountryHeadingToSettle(page) {
    await page.waitForFunction(() => {
        const heading = document.getElementById("country-name")?.textContent?.trim();
        return Boolean(heading && heading !== "Loading…" && heading !== "Country Info");
    });
}

async function saveEvidence(page, testInfo, screenshotName, evidenceName, evidence) {
    const screenshotPath = testInfo.outputPath(screenshotName);
    const evidencePath = testInfo.outputPath(evidenceName);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    fs.writeFileSync(evidencePath, JSON.stringify({
        ...evidence,
        screenshot: screenshotPath
    }, null, 2));
}

async function assertUnknownCountry(page, url, testInfo, screenshotName, evidenceName) {
    const pageErrors = collectPageErrors(page);
    const response = await page.goto(url);
    await waitForCountryHeadingToSettle(page);

    const actual = {
        url: page.url(),
        heading: (await page.locator("#country-name").textContent()).trim(),
        detailsVisible: await page.locator("#CountryInfo").isVisible(),
        flagVisible: await page.locator("#country-flag").isVisible(),
        capital: (await page.locator("#country-capital").textContent()).trim(),
        region: (await page.locator("#country-region").textContent()).trim(),
        population: (await page.locator("#country-population").textContent()).trim(),
        emissionsYear: (await page.locator("#emissions-year").textContent()).trim(),
        emissionsTotal: (await page.locator("#emissions-total").textContent()).trim(),
        emissionsLandUse: (await page.locator("#emissions-land-use").textContent()).trim(),
        emissionsPerCapita: (await page.locator("#emissions-per-capita").textContent()).trim(),
        energyYear: (await page.locator("#energy-year").textContent()).trim(),
        primaryEnergy: (await page.locator("#primary-energy").textContent()).trim(),
        renewableShare: (await page.locator("#renewable-share").textContent()).trim(),
        pageErrors
    };
    await saveEvidence(page, testInfo, screenshotName, evidenceName, actual);

    expect(response?.ok()).toBe(true);
    expect(actual.heading).toBe(notFoundHeading);
    expect(actual.flagVisible).toBe(false);
    expect(actual.capital).toBe("Not available");
    expect(actual.region).toBe("Not available");
    expect(actual.population).toBe("Not available");
    expect(actual.emissionsYear).toBe("No emissions data available");
    expect(actual.emissionsTotal).toBe("Not available");
    expect(actual.emissionsLandUse).toBe("Not available");
    expect(actual.emissionsPerCapita).toBe("Not available");
    expect(actual.energyYear).toBe("No energy data available");
    expect(actual.primaryEnergy).toBe("Not available");
    expect(actual.renewableShare).toBe("Not available");
    expect(actual.pageErrors).toEqual([]);
}

test("unknown country code shows the not-found page without unrelated country data", async ({ page }, testInfo) => {
    await assertUnknownCountry(
        page,
        "/HTML/countryinfo.html?code=zz",
        testInfo,
        "invalid-code.png",
        "invalid-code-evidence.json"
    );
});

test("missing country code shows the not-found page without unrelated country data", async ({ page }, testInfo) => {
    await assertUnknownCountry(
        page,
        "/HTML/countryinfo.html",
        testInfo,
        "missing-code.png",
        "missing-code-evidence.json"
    );
});

test("missing land-use CO2 is unavailable while valid country data remains visible", async ({ page }, testInfo) => {
    const fixture = latestEmissionWithMissingLandUseCo2("aw");
    const pageErrors = collectPageErrors(page);
    const url = `/HTML/countryinfo.html?code=${fixture.country.iso2.toLowerCase()}`;
    const response = await page.goto(url);

    await expect(page.locator("#country-name")).toHaveText(fixture.country.name);
    await expect(page.locator("#emissions-year")).toHaveText(
        `Latest emissions data: ${fixture.record.recorded_year}`
    );

    const actual = {
        url: page.url(),
        heading: (await page.locator("#country-name").textContent()).trim(),
        capital: (await page.locator("#country-capital").innerText()).trim(),
        region: (await page.locator("#country-region").innerText()).trim(),
        emissionsYear: (await page.locator("#emissions-year").innerText()).trim(),
        emissionsTotal: (await page.locator("#emissions-total").innerText()).trim(),
        emissionsLandUse: (await page.locator("#emissions-land-use").innerText()).trim(),
        emissionsPerCapita: (await page.locator("#emissions-per-capita").innerText()).trim(),
        pageErrors
    };
    await saveEvidence(page, testInfo, "missing-land-use-co2.png", "missing-land-use-co2-evidence.json", {
        sourceDataset: "database/clean/emission_clean.csv",
        sourceRow: fixture.sourceRow,
        countryCode: fixture.country.iso2,
        countryName: fixture.country.name,
        year: Number(fixture.record.recorded_year),
        missingField: "land_use_co2",
        sourceValue: fixture.record.land_use_co2,
        expectedUnavailableText: "Not available",
        expectedCo2Total: `${fixture.record.co2_total} million tonnes`,
        expectedCo2PerCapita: `${fixture.record.co2_per_capita} tonnes per person`,
        actual
    });

    expect(response?.ok()).toBe(true);
    expect(fixture.record.land_use_co2 == null || fixture.record.land_use_co2 === "").toBe(true);
    expect(actual.heading).toBe(fixture.country.name);
    expect(actual.capital).toBe(fixture.country.capital);
    expect(actual.region).toBe(fixture.country.region);
    expect(actual.emissionsYear).toBe(`Latest emissions data: ${fixture.record.recorded_year}`);
    expect(actual.emissionsTotal).toBe(`${fixture.record.co2_total} million tonnes`);
    expect(actual.emissionsLandUse).toBe("Not available");
    expect(actual.emissionsLandUse).not.toMatch(/(?:null|nan|\b0(?:\.0+)?)/i);
    expect(actual.emissionsPerCapita).toBe(`${fixture.record.co2_per_capita} tonnes per person`);
    expect(actual.pageErrors).toEqual([]);
});
