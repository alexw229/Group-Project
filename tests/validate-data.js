// tests/validate-data.js
// Checks the whole data pipeline: cleaned CSVs -> MySQL -> js/climate-data.js.
// It compares the snapshot the website reads against the CSVs it was built from,
// so it catches rows or values that got lost, changed or invented on the way.
// These checks are the evidence for test log case T30 (saved data relationships).
//
// Run with: npm test
// FAIL = something is wrong, fix it before committing a new snapshot.
// WARN = something to look at and mention in the report, not a bug in our code.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { parse } = require('csv-parse/sync');

const ROOT = path.join(__dirname, '..');

// ---------- loading ----------

function readSnapshot(file = path.join(ROOT, 'js', 'climate-data.js')) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);
  return ctx.window.CLIMATE_DATA;
}

function readCsvs(dir = path.join(ROOT, 'database', 'clean')) {
  const read = f => parse(fs.readFileSync(path.join(dir, f), 'utf8'), { columns: true, skip_empty_lines: true, bom: true });
  const csv = {
    country: read('country_clean.csv'),
    emission: read('emission_clean.csv'),
    energy: read('energy_clean.csv'),
  };
  // Optional tables: checked only once their cleaned CSV exists.
  for (const t of ['population', 'temperature']) {
    if (fs.existsSync(path.join(dir, `${t}_clean.csv`))) csv[t] = read(`${t}_clean.csv`);
  }
  return csv;
}

// ---------- helpers ----------

const key = r => r.iso_code + '|' + r.recorded_year;
const isBlank = v => v === '' || v === null || v === undefined;
// MySQL FLOAT columns keep about 6 significant digits, so allow a tiny difference.
const same = (a, b) => Math.abs(a - b) <= 0.001 + 1e-6 * Math.abs(b);

// ---------- the checks ----------
// Each check returns { ok, msg, detail }. Warnings use level 'warn'.

function runChecks(D, CSV, opts = {}) {
  const results = [];
  const fail = (ok, msg, detail) => results.push({ level: 'fail', ok, msg, detail });
  const warn = (ok, msg, detail) => results.push({ level: 'warn', ok, msg, detail });
  const thisYear = opts.thisYear || new Date().getFullYear();

  // 1. Completeness: every CSV row made it through MySQL into the snapshot.
  const OPTIONAL = { population: ['population'], temperature: ['temperature_anomaly'] };
  const DATA_TABLES = ['emission', 'energy', ...Object.keys(OPTIONAL).filter(t => CSV[t])];
  for (const t of ['country', ...DATA_TABLES]) {
    fail(Array.isArray(D[t]) && D[t].length === CSV[t].length,
      `${t}: snapshot has the same number of rows as the CSV (${D[t].length} vs ${CSV[t].length})`);
  }
  const withCo2 = D.emission.filter(e => e.co2_per_capita !== null).length;
  fail(D.climate.length === withCo2,
    `climate: one rating for every emission row that has CO2 per person (${D.climate.length} vs ${withCo2})`);

  // 2. Values survive the pipeline unchanged, and blanks stay blank (not 0).
  for (const [t, cols] of [['emission', ['co2_total', 'co2_per_capita', 'land_use_co2']],
                           ['energy', ['primary_energy', 'renewable_share']],
                           ...Object.keys(OPTIONAL).filter(t => CSV[t]).map(t => [t, OPTIONAL[t]])]) {
    const snap = new Map(D[t].map(r => [key(r), r]));
    const bad = [], zeroed = [], missing = [];
    for (const r of CSV[t]) {
      const s = snap.get(key(r));
      if (!s) { missing.push(key(r)); continue; }
      for (const c of cols) {
        if (isBlank(r[c])) { if (s[c] !== null) zeroed.push(`${key(r)} ${c}=${s[c]}`); }
        else if (s[c] === null || !same(s[c], Number(r[c]))) bad.push(`${key(r)} ${c}: csv ${r[c]}, snapshot ${s[c]}`);
      }
    }
    fail(missing.length === 0, `${t}: every CSV country-year is in the snapshot`, missing.slice(0, 3));
    fail(bad.length === 0, `${t}: every value matches the CSV`, bad.slice(0, 3));
    fail(zeroed.length === 0, `${t}: blank cells are still missing (null), not turned into 0`, zeroed.slice(0, 3));
  }
  {
    const snap = new Map(D.country.map(c => [c.iso_code, c]));
    const bad = CSV.country.filter(r => {
      const s = snap.get(r.iso_code);
      return !s || s.name !== r.name || (s.iso2 || '') !== r.iso2 || (s.capital || '') !== r.capital;
    }).map(r => r.iso_code);
    fail(bad.length === 0, 'country: names, two-letter codes and capitals match the CSV', bad.slice(0, 3));
  }

  // 3. Integrity: codes are unique and every row points at a real country.
  const codes = new Set(D.country.map(c => c.iso_code));
  fail(codes.size === D.country.length, 'country: three-letter codes are unique');
  const iso2 = D.country.map(c => c.iso2).filter(Boolean);
  const dupIso2 = iso2.filter((c, i) => iso2.indexOf(c) !== i);
  fail(dupIso2.length === 0, 'country: two-letter codes are unique (the site looks countries up by these)', dupIso2.slice(0, 3));
  fail(D.country.every(c => /^[A-Z]{3}$/.test(c.iso_code)), 'country: every code is 3 capital letters');
  fail(D.country.every(c => !c.iso2 || /^[A-Z]{2}$/.test(c.iso2)), 'country: every two-letter code is 2 capital letters');
  for (const t of [...DATA_TABLES, 'climate']) {
    const orphans = D[t].filter(r => !codes.has(r.iso_code)).map(key);
    fail(orphans.length === 0, `${t}: every row belongs to a country`, orphans.slice(0, 3));
    const seen = new Set(), dups = [];
    D[t].forEach(r => { if (seen.has(key(r))) dups.push(key(r)); seen.add(key(r)); });
    fail(dups.length === 0, `${t}: no duplicate country-year`, dups.slice(0, 3));
  }

  // 4. Ranges: values are physically possible.
  const out = (rows, test) => rows.filter(test).map(key);
  for (const t of [...DATA_TABLES, 'climate']) {
    const r = out(D[t], x => x.recorded_year < 1990 || x.recorded_year > thisYear);
    fail(r.length === 0, `${t}: years between 1990 and ${thisYear}`, r.slice(0, 3));
  }
  let r = out(D.emission, x => x.co2_per_capita !== null && x.co2_per_capita < 0);
  fail(r.length === 0, 'emission: CO2 per person is never negative', r.slice(0, 3));
  r = out(D.emission, x => x.co2_total !== null && x.co2_total < 0);
  fail(r.length === 0, 'emission: total CO2 is never negative (land use CO2 can be)', r.slice(0, 3));
  if (CSV.population) {
    r = out(D.population, x => x.population !== null && x.population < 0);
    fail(r.length === 0, 'population: never negative', r.slice(0, 3));
  }
  if (CSV.temperature) {
    r = out(D.temperature, x => x.temperature_anomaly !== null && Math.abs(x.temperature_anomaly) > 10);
    fail(r.length === 0, 'temperature: anomaly is within ±10 °C', r.slice(0, 3));
  }
  r = out(D.energy, x => x.renewable_share !== null && (x.renewable_share < 0 || x.renewable_share > 100));
  fail(r.length === 0, 'energy: renewable share is between 0 and 100', r.slice(0, 3));
  r = D.country.filter(c => c.latitude === null || c.longitude === null || Math.abs(c.latitude) > 90 || Math.abs(c.longitude) > 180).map(c => c.iso_code);
  fail(r.length === 0, 'country: every country has a valid latitude and longitude (for the weather API)', r.slice(0, 3));

  // 5. Climate rating: recompute it independently from the emissions and compare.
  {
    const byYear = {};
    D.emission.forEach(e => { if (e.co2_per_capita !== null) (byYear[e.recorded_year] ??= []).push(e); });
    const rating = new Map(D.climate.map(c => [key(c), c]));
    const wrongOrder = [], uneven = [], extremes = [], ties = [];
    for (const y in byYear) {
      const list = [...byYear[y]].sort((a, b) => a.co2_per_capita - b.co2_per_capita);
      const rank = { Good: 0, Fair: 1, Poor: 2 };
      for (let i = 1; i < list.length; i++) {
        const a = rating.get(key(list[i - 1])), b = rating.get(key(list[i]));
        if (!a || !b) continue;
        // Lower CO2 per person must never get a worse rating than higher CO2 per person.
        if (list[i - 1].co2_per_capita < list[i].co2_per_capita && rank[a.rating] > rank[b.rating]) wrongOrder.push(`${y}: ${a.iso_code} vs ${b.iso_code}`);
        // Tie rule: exactly equal CO2 per person must get exactly the same score.
        if (list[i - 1].co2_per_capita === list[i].co2_per_capita && a.score !== b.score) ties.push(`${y}: ${a.iso_code} ${a.score} vs ${b.iso_code} ${b.score}`);
      }
      const counts = { Good: 0, Fair: 0, Poor: 0 };
      list.forEach(e => { const c = rating.get(key(e)); if (c) counts[c.rating]++; });
      const third = list.length / 3;
      if (Object.values(counts).some(n => Math.abs(n - third) > 3)) uneven.push(`${y}: ${JSON.stringify(counts)}`);
      const lo = rating.get(key(list[0])), hi = rating.get(key(list[list.length - 1]));
      if (list.length > 2 && (!lo || lo.rating !== 'Good' || !hi || hi.rating !== 'Poor')) extremes.push(y);
    }
    fail(D.climate.every(c => ['Good', 'Fair', 'Poor'].includes(c.rating) && c.colour && c.score >= 0 && c.score <= 100),
      'climate: every rating is Good, Fair or Poor, with a colour and a score from 0 to 100');
    fail(D.climate.every(c => ({ Good: 'green', Fair: 'amber', Poor: 'red' })[c.rating] === c.colour),
      'climate: colours match ratings (Good green, Fair amber, Poor red)');
    fail(wrongOrder.length === 0, 'climate: a country with lower CO2 per person never gets a worse rating that year', wrongOrder.slice(0, 3));
    fail(ties.length === 0, 'climate: countries with equal CO2 per person get the same score (tie rule)', ties.slice(0, 3));
    fail(extremes.length === 0, 'climate: the lowest emitter each year is Good and the highest is Poor', extremes.slice(0, 3));
    fail(uneven.length === 0, 'climate: each year splits into roughly equal thirds', uneven.slice(0, 3));
  }

  // 6. The snapshot is current.
  fail(!!D.exportedAt && !isNaN(Date.parse(D.exportedAt)), 'snapshot: has an export date');

  // 7. Data quality warnings: real-world oddities to investigate and report.
  {
    const byC = {};
    D.emission.forEach(e => (byC[e.iso_code] ??= []).push(e));
    const jumps = [];
    for (const c in byC) {
      const rows = byC[c].sort((a, b) => a.recorded_year - b.recorded_year);
      for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1].co2_total, b = rows[i].co2_total;
        if (a > 0.1 && b > 0.1 && (b / a > 2 || a / b > 2)) jumps.push(`${c} ${rows[i - 1].recorded_year}-${rows[i].recorded_year}: ${a} to ${b} Mt`);
      }
    }
    warn(jumps.length === 0, `emission: ${jumps.length} year-on-year jumps where total CO2 more than doubles or halves (check against OWID)`, jumps.slice(0, 5));

    const byE = {};
    D.energy.forEach(e => (byE[e.iso_code] ??= []).push(e));
    const flat = [];
    for (const c in byE) {
      const rows = byE[c].sort((a, b) => a.recorded_year - b.recorded_year);
      for (let i = 2; i < rows.length; i++) {
        const v = rows[i].primary_energy;
        if (v !== null && v === rows[i - 1].primary_energy && v === rows[i - 2].primary_energy) { flat.push(`${c} ${rows[i - 2].recorded_year}-${rows[i].recorded_year}: ${v}`); break; }
      }
    }
    warn(flat.length === 0, `energy: ${flat.length} countries with the same primary energy 3 years running (probably estimated by the source)`, flat.slice(0, 5));

    const latest = Math.max(...D.climate.map(c => c.recorded_year));
    const rated = new Set(D.climate.filter(c => c.recorded_year === latest).map(c => c.iso_code));
    const noRating = D.country.filter(c => c.iso2 && !rated.has(c.iso_code)).map(c => c.name);
    warn(noRating.length === 0, `climate: ${noRating.length} countries have no rating for ${latest} (the site will show an older year or No data)`, noRating.slice(0, 5));

    const withRenew = new Set(D.energy.filter(e => e.renewable_share !== null).map(e => e.iso_code));
    warn(withRenew.size === D.country.length, `energy: renewable share exists for ${withRenew.size} of ${D.country.length} countries`);
    const noCapital = D.country.filter(c => !c.capital).map(c => c.name);
    warn(noCapital.length === 0, `country: ${noCapital.length} without a capital`, noCapital.slice(0, 5));
  }

  return results;
}

// ---------- run from the command line ----------

if (require.main === module) {
  const D = readSnapshot();
  const CSV = readCsvs();
  const results = runChecks(D, CSV);
  let fails = 0, warns = 0;
  for (const r of results) {
    const tag = r.ok ? 'PASS' : r.level === 'warn' ? 'WARN' : 'FAIL';
    if (!r.ok) r.level === 'warn' ? warns++ : fails++;
    console.log(`${tag}  ${r.msg}`);
    if (!r.ok && r.detail && r.detail.length) r.detail.forEach(d => console.log(`        ${d}`));
  }
  const passed = results.filter(r => r.ok).length;
  console.log(`\n${passed} passed, ${fails} failed, ${warns} warnings`);
  console.log(fails ? 'Some checks FAILED' : 'All checks passed');
  process.exit(fails ? 1 : 0);
}

module.exports = { runChecks, readSnapshot, readCsvs };
