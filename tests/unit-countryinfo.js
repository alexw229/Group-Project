// MARCEL 2024-06-05 TESTING

// Test log cases T08 and T09: the country page's real code (js/countryinfo.js + js/data.js)

// run on the real saved data (js/climate-data.js), checked for Brazil.

// It loads HTML/countryinfo.html?code=br into a fake browser (jsdom), picks years from the
// dropdowns exactly as a user would, and compares what the page shows with the saved rows.
//
//   Set up: Does a set up test to make sure the page loaded and the saved data has Brazil rows, then runs two tests:
//
//   T08: Steps: Compare three Brazil metrics with matching saved country/year rows. Record raw and displayed values. 
//        Expected: Values agree after rounding; units and years are clear.
//        
//   T09  Earliest and latest years for both emissions and energy: the dropdown offers
//        the right years, and all four selections show the saved values.
//
// uses jsdom to run the page in a fake browser, so it can test the real code without a real browser.
// Needs jsdom once:  npm install
// Run with: npm run test:country  or node tests/unit-countryinfo.js)

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const { readSnapshot } = require('./validate-data');

const ROOT = path.join(__dirname, '..');
const ISO = 'BRA';

// ---------- saved data (read independently of the page) ----------

const saved = readSnapshot();
const savedRows = table => saved[table].filter(r => r.iso_code === ISO);
const emissionRows = savedRows('emission')
  .filter(r => r.co2_total != null || r.land_use_co2 != null || r.co2_per_capita != null);
const energyRows = savedRows('energy')
  .filter(r => r.primary_energy != null || r.renewable_share != null);
const rowFor = (rows, year) => rows.find(r => r.recorded_year === year);
const years = rows => rows.map(r => r.recorded_year);

// What the page should show for a saved value (same wording as js/countryinfo.js).
const expected = (raw, unit) => raw == null ? 'Not available' : `${Number(raw)}${unit}`;

// ---------- fake browser ----------

const html = fs.readFileSync(path.join(ROOT, 'HTML', 'countryinfo.html'), 'utf8');
const dom = new JSDOM(html, {
  runScripts: 'outside-only',
  url: 'http://localhost/HTML/countryinfo.html?code=br',
});
const { window } = dom;
const doc = window.document;
for (const file of ['climate-data.js', 'data.js', 'countryinfo.js']) {
  window.eval(fs.readFileSync(path.join(ROOT, 'js', file), 'utf8'));
}

const $ = s => doc.querySelector(s);
const text = id => doc.getElementById(id).textContent;
const optionYears = id => [...doc.querySelectorAll(`#${id} option`)].map(o => o.value).filter(Boolean).map(Number);
function pick(selectId, year) {
  const select = doc.getElementById(selectId);
  select.value = String(year);
  select.dispatchEvent(new window.Event('change', { bubbles: true }));
}

// ---------- output helpers ----------
// Results are printed as they happen, grouped into sections (one per test case)
// and sub-groups (one per year), with the metric values in an aligned table.

const results = []; // { section:ok } for the summary at the end
let currentSection = 'Setup';
const LINE = '='.repeat(72);
const RULE = '-'.repeat(72);
const PASS = 'PASS';
const FAIL = 'FAIL';
const tag = ok => (ok ? PASS : FAIL);

function title(text) {
  console.log(`${LINE}\n  ${text}\n${LINE}`);
}

function section(id, text) {
  currentSection = id;
  console.log(`\n${id}  ${text}\n${RULE}`);
}

function group(text) {
  console.log(`\n  ${text}`);
}

function check(msg, ok, got) {
  results.push({ section: currentSection, ok });
  const detail = ok || got === undefined ? '' : `   (got: ${JSON.stringify(got)})`;
  console.log(`    ${tag(ok)}  ${msg}${detail}`);
}

// Prints one table row per metric: saved raw value next to the text shown on the page.
function metricTable(metrics, row) {
  const cols = [18, 14, 28];
  const line = (a, b, c, d) => `    ${a.padEnd(cols[0])}${b.padEnd(cols[1])}${c.padEnd(cols[2])}${d}`;

  console.log(line('Metric', 'Saved (raw)', 'Shown on page', 'Result'));
  console.log(line('-'.repeat(16), '-'.repeat(12), '-'.repeat(26), '------'));

  for (const [label, key, id, unit] of metrics) {
    const raw = row[key];
    const want = expected(raw, unit);
    const shown = text(id);
    const ok = shown === want;

    results.push({ section: currentSection, ok });
    console.log(line(label, raw == null ? 'null' : String(raw), shown, tag(ok)));

    if (!ok) console.log(`      expected: "${want}"`);
  }
}

// ---------------------------------------- checks ----------------------------------------

const EMISSION_METRICS = [
  ['CO2 total', 'co2_total', 'emissions-total', ' million tonnes'],
  ['Land-use CO2', 'land_use_co2', 'emissions-land-use', ' million tonnes'],
  ['CO2 per capita', 'co2_per_capita', 'emissions-per-capita', ' tonnes per person'],
];
const ENERGY_METRICS = [
  ['Primary energy', 'primary_energy', 'primary-energy', ' TWh'],
  ['Renewable share', 'renewable_share', 'renewable-share', '%'],
];

function checkEmissionYear(heading, year) {
  group(heading);
  pick('emissions-year-select', year);
  check(`Heading reads "Emissions data: ${year}"`, text('emissions-year') === `Emissions data: ${year}`, text('emissions-year'));
  check('Emissions table is visible', !$('#emissions-summary').hidden);
  metricTable(EMISSION_METRICS, rowFor(emissionRows, year));
}

function checkEnergyYear(heading, year) {
  group(heading);
  pick('energy-year-select', year);
  check(`Heading reads "Energy data: ${year}"`, text('energy-year') === `Energy data: ${year}`, text('energy-year'));
  check('Energy table is visible', !$('#energy-summary').hidden);
  metricTable(ENERGY_METRICS, rowFor(energyRows, year));
}

function runTests() {
  section('Setup', 'Page and saved data loaded');
  check(`Saved data has Brazil rows (${emissionRows.length} emission, ${energyRows.length} energy)`,
    emissionRows.length > 0 && energyRows.length > 0);
  check('Page shows Brazil', text('country-details-heading') === 'Brazil', text('country-details-heading'));

  // T08: latest year where all three emission metrics are saved (taken from the data, not hard-coded)
  const fullRows = emissionRows.filter(r => r.co2_total != null && r.land_use_co2 != null && r.co2_per_capita != null);
  const t08Year = Math.max(...years(fullRows));
  section('T08', 'Three Brazil emission metrics vs saved country/year row');
  checkEmissionYear(`Brazil, ${t08Year} (latest year with all three metrics saved)`, t08Year);

  // T09: earliest and latest years in each dropdown, compared with the saved rows.
  const emYears = optionYears('emissions-year-select');
  const enYears = optionYears('energy-year-select');
  const em = { earliest: Math.min(...years(emissionRows)), latest: Math.max(...years(emissionRows)) };
  const en = { earliest: Math.min(...years(energyRows)), latest: Math.max(...years(energyRows)) };
  section('T09', 'Earliest and latest years for emissions and energy');

  group('Dropdown years vs saved data');
  check(`Emissions latest:   dropdown ${emYears[0]}, saved ${em.latest}`, emYears[0] === em.latest);
  check(`Emissions earliest: dropdown ${emYears.at(-1)}, saved ${em.earliest}`, emYears.at(-1) === em.earliest);
  check(`Energy latest:      dropdown ${enYears[0]}, saved ${en.latest}`, enYears[0] === en.latest);
  check(`Energy earliest:    dropdown ${enYears.at(-1)}, saved ${en.earliest}`, enYears.at(-1) === en.earliest);

  checkEmissionYear(`1/4  Emissions, earliest year (${em.earliest})`, em.earliest);
  checkEmissionYear(`2/4  Emissions, latest year (${em.latest})`, em.latest);
  checkEnergyYear(`3/4  Energy, earliest year (${en.earliest})`, en.earliest);
  checkEnergyYear(`4/4  Energy, latest year (${en.latest})`, en.latest);
}

function printSummary() {
  console.log(`\n${LINE}\n  Summary\n${LINE}`);
  for (const id of [...new Set(results.map(r => r.section))]) {
    const rows = results.filter(r => r.section === id);
    const passed = rows.filter(r => r.ok).length;
    console.log(`  ${id.padEnd(8)}${tag(passed === rows.length)}  ${passed} of ${rows.length} checks passed`);
  }
  const failed = results.filter(r => !r.ok).length;
  console.log(`${RULE}\n  Total   ${tag(!failed)}  ${results.length - failed} of ${results.length} checks passed\n`);
  return failed;
}

// showCountry() is async; wait until it has filled the page (or give up after ~2s).
async function main() {
  title('Country page tests - Brazil (BRA), countryinfo.html?code=br');
  for (let i = 0; i < 200 && $('#CountryInfo').hidden; i++) await new Promise(r => setTimeout(r, 10));
  if ($('#CountryInfo').hidden) {
    console.log(`FAIL  Country page never loaded: "${text('country-name')}"`);
    process.exit(1);
  }

  runTests();
  process.exit(printSummary() ? 1 : 0);
}

main();
