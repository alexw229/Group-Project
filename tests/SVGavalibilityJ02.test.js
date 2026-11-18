
const fs = require("fs");
const path = require("path");

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:5501";
const ASSET_PATH = "assets/world.svg"; 
const URL = `${BASE_URL}/${ASSET_PATH}`;

describe("J02 SVG asset availability", () => {
	test("the asset exists on disk with exactly this path and case", () => {

		expect(fs.existsSync(path.join(__dirname, "../assets/world.svg"))).toBe(true);
});

	describe(`served at ${URL}`, () => {
		let response;
		let body;

		beforeAll(async () => {
			try {
				response = await fetch(URL);
				body = (await response.text()).trim().toLowerCase();
			} catch (error) {
				throw new Error(`Could not reach ${URL}. Is Live Server running on that port?`);
			}
		});

		test("returns HTTP 200", () => {
			expect(response.status).toBe(200);
		});

		test("is not an HTML fallback page", () => {
			expect(body.startsWith("<!doctype html")).toBe(false);
			expect(body).not.toContain("<html");
		});

		test("contains an SVG document marker", () => {
			expect(body).toContain("<svg");
			expect(body).toContain("</svg>");
		});

        test("contains path elements within the SVG", () => {
            expect(body).toContain("<path");
            expect(body).toContain("/>");
        });

		test("has an SVG content type", () => {
			expect(response.headers.get("content-type")).toContain("image/svg+xml");
		});
	});
});