const { expect, test } = require("@playwright/test");
const fs = require("node:fs");

const mapSelector = "#world-map";
const zoomInSelector = "#map-zoom-in";
const zoomOutSelector = "#map-zoom-out";
const minZoom = 1;
const maxZoom = 3;
const zoomStep = 0.25;

async function waitForMapReady(page) {
    await expect.poll(() => page.locator(mapSelector).evaluate(map => (
        Boolean(map.contentDocument?.getElementById("zoom-countries"))
    ))).toBe(true);
}

async function openMap(page) {
    await page.goto("/HTML/Mainpage.html");
    await waitForMapReady(page);
}

async function mapState(page) {
    return page.locator(mapSelector).evaluate(map => {
        const document = map.contentDocument;
        const svg = document?.querySelector("svg");
        const countries = document?.getElementById("zoom-countries");
        const transform = countries?.transform.baseVal.consolidate();

        if (!svg || !countries || !transform) {
            throw new Error("The SVG map zoom transform is not initialized");
        }

        const matrix = transform.matrix;
        const viewBox = svg.viewBox.baseVal;
        const centreX = viewBox.x + viewBox.width / 2;
        const centreY = viewBox.y + viewBox.height / 2;

        return {
            zoom: matrix.a,
            panX: matrix.e - (1 - matrix.a) * centreX,
            panY: matrix.f - (1 - matrix.d) * centreY,
            maxPanX: viewBox.width * (matrix.a - 1) / 2,
            maxPanY: viewBox.height * (matrix.d - 1) / 2,
            svgOverflow: svg.style.overflow,
            viewBox: {
                width: viewBox.width,
                height: viewBox.height
            }
        };
    });
}

async function pageGeometry(page) {
    return page.evaluate(() => {
        const rectangle = element => {
            const { x, y, width, height } = element.getBoundingClientRect();
            return { x, y, width, height };
        };

        return {
            header: rectangle(document.querySelector(".cf-header")),
            map: rectangle(document.querySelector("#world-map")),
            mapViewport: rectangle(document.querySelector(".cf-map-viewport"))
        };
    });
}

function expectSameRectangle(actual, expected) {
    for (const dimension of ["x", "y", "width", "height"]) {
        expect(Math.abs(actual[dimension] - expected[dimension])).toBeLessThan(0.5);
    }
}

function expectMapContained(geometry) {
    const tolerance = 1;
    expect(geometry.map.x).toBeGreaterThanOrEqual(geometry.mapViewport.x - tolerance);
    expect(geometry.map.y).toBeGreaterThanOrEqual(geometry.mapViewport.y - tolerance);
    expect(geometry.map.x + geometry.map.width)
        .toBeLessThanOrEqual(geometry.mapViewport.x + geometry.mapViewport.width + tolerance);
    expect(geometry.map.y + geometry.map.height)
        .toBeLessThanOrEqual(geometry.mapViewport.y + geometry.mapViewport.height + tolerance);
}

async function clickDisabledButton(page, selector) {
    const box = await page.locator(selector).boundingBox();
    if (!box) throw new Error(`Could not locate ${selector}`);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

async function dragMap(page, start, end) {
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 12 });
    await page.mouse.up();
}

async function zoomToMaximum(page) {
    const zoomIn = page.locator(zoomInSelector);
    while ((await mapState(page)).zoom < maxZoom) {
        await zoomIn.click();
    }
    await expect(zoomIn).toBeDisabled();
}

async function saveEvidence(testInfo, fileName, evidence) {
    fs.writeFileSync(
        testInfo.outputPath(fileName),
        JSON.stringify(evidence, null, 2)
    );
}

test("zoom controls apply the configured step and enforce both limits", async ({ page }, testInfo) => {
    await openMap(page);

    const initial = await mapState(page);
    const initialGeometry = await pageGeometry(page);
    const zoomIn = page.locator(zoomInSelector);
    const zoomOut = page.locator(zoomOutSelector);
    const zoomMeasurements = [];

    expect(initial.zoom).toBe(minZoom);
    expect(initial.panX).toBe(0);
    expect(initial.panY).toBe(0);
    await expect(zoomOut).toBeDisabled();
    expectMapContained(initialGeometry);
    await page.screenshot({
        path: testInfo.outputPath("initial-map.png"),
        fullPage: true
    });

    let current = initial;
    while (current.zoom < maxZoom) {
        await zoomIn.click();
        const next = await mapState(page);
        expect(next.zoom - current.zoom).toBeCloseTo(zoomStep, 8);
        zoomMeasurements.push({ before: current.zoom, after: next.zoom });
        current = next;
    }

    const maximum = current;
    const maximumGeometry = await pageGeometry(page);
    expect(maximum.zoom).toBe(maxZoom);
    expect(maximum.svgOverflow).toBe("hidden");
    await expect(zoomIn).toBeDisabled();
    await expect(zoomOut).toBeEnabled();
    expectMapContained(maximumGeometry);
    expectSameRectangle(maximumGeometry.header, initialGeometry.header);
    expectSameRectangle(maximumGeometry.map, initialGeometry.map);
    await page.screenshot({
        path: testInfo.outputPath("maximum-zoom-map.png"),
        fullPage: true
    });

    await clickDisabledButton(page, zoomInSelector);
    expect((await mapState(page)).zoom).toBe(maxZoom);

    while (current.zoom > minZoom) {
        await zoomOut.click();
        const next = await mapState(page);
        expect(current.zoom - next.zoom).toBeCloseTo(zoomStep, 8);
        zoomMeasurements.push({ before: current.zoom, after: next.zoom });
        current = next;
    }

    const minimum = await mapState(page);
    const minimumGeometry = await pageGeometry(page);
    expect(minimum.zoom).toBe(minZoom);
    await expect(zoomOut).toBeDisabled();
    await clickDisabledButton(page, zoomOutSelector);
    expect((await mapState(page)).zoom).toBe(minZoom);

    expectSameRectangle(minimumGeometry.header, initialGeometry.header);
    expectSameRectangle(minimumGeometry.map, initialGeometry.map);
    expectMapContained(minimumGeometry);

    await saveEvidence(testInfo, "zoom-measurements.json", {
        configured: { minZoom, maxZoom, zoomStep },
        zoomMeasurements,
        initial,
        maximum,
        minimum,
        initialGeometry,
        maximumGeometry,
        minimumGeometry
    });
    console.log(`[T06 zoom] ${JSON.stringify({ zoomMeasurements, initial, maximum, minimum })}`);
});

test("panning moves the map and clamps it at the configured boundaries", async ({ page }, testInfo) => {
    await openMap(page);
    await zoomToMaximum(page);

    const mapBox = await page.locator(mapSelector).boundingBox();
    if (!mapBox) throw new Error("Could not locate the SVG map viewport");
    const viewport = await page.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight
    }));
    const beforeDrag = await mapState(page);
    const positiveStart = { x: mapBox.x + 3, y: mapBox.y + 3 };
    const positiveEnd = { x: viewport.width - 2, y: viewport.height - 2 };

    await dragMap(page, positiveStart, positiveEnd);
    const positiveBoundary = await mapState(page);
    expect(positiveBoundary.panX).toBeGreaterThan(0);
    expect(positiveBoundary.panY).toBeGreaterThan(0);
    expect(positiveBoundary.svgOverflow).toBe("hidden");
    expect(Math.abs(positiveBoundary.panX - positiveBoundary.maxPanX)).toBeLessThanOrEqual(1);
    expect(Math.abs(positiveBoundary.panY - positiveBoundary.maxPanY)).toBeLessThanOrEqual(1);

    const negativeStart = {
        x: mapBox.x + mapBox.width - 3,
        y: mapBox.y + mapBox.height - 3
    };
    const negativeEnd = { x: 2, y: 2 };
    const negativeMeasurements = [];

    for (let attempt = 0; attempt < 3; attempt++) {
        await dragMap(page, negativeStart, negativeEnd);
        negativeMeasurements.push(await mapState(page));
    }

    const negativeBoundary = negativeMeasurements[negativeMeasurements.length - 1];
    expect(negativeBoundary.panX).toBeLessThan(0);
    expect(negativeBoundary.panY).toBeLessThan(0);
    for (const state of negativeMeasurements) {
        expect(state.panX).toBeGreaterThanOrEqual(-state.maxPanX - 1);
        expect(state.panX).toBeLessThanOrEqual(state.maxPanX + 1);
        expect(state.panY).toBeGreaterThanOrEqual(-state.maxPanY - 1);
        expect(state.panY).toBeLessThanOrEqual(state.maxPanY + 1);
        expect(state.svgOverflow).toBe("hidden");
    }
    expect(Math.abs(negativeBoundary.panX + negativeBoundary.maxPanX)).toBeLessThanOrEqual(1);
    expect(Math.abs(negativeBoundary.panY + negativeBoundary.maxPanY)).toBeLessThanOrEqual(1);
    await page.screenshot({
        path: testInfo.outputPath("pan-at-boundary.png"),
        fullPage: true
    });
    await saveEvidence(testInfo, "pan-measurements.json", {
        zoom: beforeDrag.zoom,
        configuredPanBounds: {
            maxPanX: beforeDrag.maxPanX,
            maxPanY: beforeDrag.maxPanY
        },
        beforeDrag,
        positiveBoundary,
        negativeMeasurements
    });
    console.log(`[T06 pan] ${JSON.stringify({ beforeDrag, positiveBoundary, negativeMeasurements })}`);
});

test("refreshing the page restores the map's initial zoom and position", async ({ page }, testInfo) => {
    await openMap(page);
    await zoomToMaximum(page);

    const mapBox = await page.locator(mapSelector).boundingBox();
    if (!mapBox) throw new Error("Could not locate the SVG map viewport");
    const viewport = await page.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight
    }));

    await dragMap(
        page,
        { x: mapBox.x + 3, y: mapBox.y + 3 },
        { x: viewport.width - 2, y: viewport.height - 2 }
    );
    const beforeRefresh = await mapState(page);
    expect(beforeRefresh.zoom).toBe(maxZoom);
    expect(beforeRefresh.panX).toBeGreaterThan(0);
    expect(beforeRefresh.panY).toBeGreaterThan(0);

    const response = await page.reload();
    expect(response?.ok()).toBe(true);
    await waitForMapReady(page);
    const afterRefresh = await mapState(page);

    expect(afterRefresh.zoom).toBe(minZoom);
    expect(afterRefresh.panX).toBe(0);
    expect(afterRefresh.panY).toBe(0);
    await page.screenshot({
        path: testInfo.outputPath("map-after-refresh.png"),
        fullPage: true
    });
    await saveEvidence(testInfo, "refresh-reset-measurements.json", {
        beforeRefresh,
        afterRefresh
    });
    console.log(`[T06 refresh reset] ${JSON.stringify({ beforeRefresh, afterRefresh })}`);
});

