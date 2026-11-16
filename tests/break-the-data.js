// tests/break-the-data.js
// Proves the checks in validate-data.js actually work.
// It takes a copy of the real data, breaks it in one specific way at a time
// (the kind of mistake a bug in our scripts could make), and confirms the
// checks catch every break. Nothing on disk or in MySQL is changed.
//
// Run with: npm run test:break

const { runChecks, readSnapshot, readCsvs } = require('./validate-data');

const real = readSnapshot();
const CSV = readCsvs();
const copy = () => JSON.parse(JSON.stringify(real));
const find = (D, t, iso, year) => D[t].find(r => r.iso_code === iso && r.recorded_year === year);
const latestYear = Math.max(...real.climate.map(c => c.recorded_year));

// Each break: what a bug would do, and how we fake it on a copy.
const breaks = [
  ['A row is lost between the CSV and the snapshot', D => { D.emission.splice(100, 1); }],
  ['A blank cell is stored as 0 instead of missing', D => { D.emission.find(e => e.land_use_co2 === null).land_use_co2 = 0; }],
  ['A value is changed on the way (UK 2020 CO2 x10)', D => { find(D, 'emission', 'GBR', 2020).co2_total *= 10; }],
  ['The load runs twice and duplicates every row', D => { D.energy = D.energy.concat(D.energy); }],
  ['A row points at a country that does not exist', D => { D.emission[0].iso_code = 'XXX'; }],
  ['Two countries share a two-letter code', D => { D.country.find(c => c.iso_code === 'FRA').iso2 = 'GB'; }],
  ['A country loses its coordinates', D => { D.country.find(c => c.iso_code === 'JPN').latitude = null; }],
  ['Renewable share is out of range (150%)', D => { D.energy.find(e => e.renewable_share !== null).renewable_share = 150; }],
  ['The lowest emitter is rated Poor', D => {
    const rows = D.emission.filter(e => e.recorded_year === latestYear && e.co2_per_capita !== null)
      .sort((a, b) => a.co2_per_capita - b.co2_per_capita);
    const c = find(D, 'climate', rows[0].iso_code, latestYear); c.rating = 'Poor'; c.colour = 'red';
  }],
  ['Two countries with equal CO2 get different scores (Burundi and Nepal 1990)', D => { find(D, 'climate', 'NPL', 1990).score = 99.5; }],
  ['A rating has the wrong colour', D => { const c = D.climate.find(x => x.rating === 'Good'); c.colour = 'red'; }],
  ['The rating is reversed (high CO2 rated Good)', D => {
    D.climate.forEach(c => { c.rating = { Good: 'Poor', Poor: 'Good', Fair: 'Fair' }[c.rating]; c.colour = { Good: 'green', Fair: 'amber', Poor: 'red' }[c.rating]; });
  }],
  ['A year outside the range sneaks in (1850)', D => { D.energy[0].recorded_year = 1850; }],
  ['A population row is lost', D => { if (D.population) D.population.pop(); else D.energy.pop(); }],
];

let missed = 0;
for (const [name, breakIt, opts] of breaks) {
  const D = copy();
  breakIt(D);
  const caughtBy = runChecks(D, CSV, opts).filter(r => !r.ok);
  const ok = caughtBy.some(r => r.level === 'fail') || (opts && caughtBy.length > 0);
  if (!ok) missed++;
  console.log(`${ok ? 'CAUGHT' : 'MISSED'}  ${name}`);
  if (ok) console.log(`        by: ${caughtBy.find(r => r.level === 'fail' || opts).msg}`);
}

// Control: the unbroken data must pass, or the checks are just failing everything.
const control = runChecks(copy(), CSV).filter(r => !r.ok && r.level === 'fail');
console.log(`${control.length === 0 ? 'PASS  ' : 'FAIL  '}  Control: the real data passes with no failures`);

console.log(`\n${breaks.length - missed} of ${breaks.length} breaks caught`);
process.exit(missed || control.length ? 1 : 0);
