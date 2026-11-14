const test = require("node:test");
const assert = require("node:assert/strict");
const { findCountryByName } = require("../js/search.js");

const countries = [{ countryName: "Brazil", countryCode: "br" }];

test("looks up Brazil", () => {
    assert.equal(findCountryByName(countries, "Brazil").countryCode, "br");
});

test("looks up brazil in lowercase", () => {
    assert.equal(findCountryByName(countries, "brazil").countryCode, "br");
});

test("looks up BRAZIL in uppercase", () => {
    assert.equal(findCountryByName(countries, "BRAZIL").countryCode, "br");
});

test("looks up Brazil with leading and trailing spaces", () => {
    assert.equal(findCountryByName(countries, "  Brazil  ").countryCode, "br");
});

test("returns undefined for blank input", () => {
    assert.equal(findCountryByName(countries, ""), undefined);
});

test("returns undefined for an unknown country", () => {
    assert.equal(findCountryByName(countries, "Atlantis"), undefined);
});
