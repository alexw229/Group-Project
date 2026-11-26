// database/load-data.js
// Loads the cleaned CSVs in database/clean/ into the climatedata database,
// then works out the climate rating for every country and year.
// Run with: npm run load   (run npm run setup first so the tables exist)

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { parse } = require('csv-parse/sync');

const CLEAN_DIR = path.join(__dirname, 'clean');

// Read a cleaned CSV. Blank cells become null (missing data), not 0.
function readCsv(file) {
  const text = fs.readFileSync(path.join(CLEAN_DIR, file), 'utf8');
  const rows = parse(text, { columns: true, skip_empty_lines: true, bom: true });
  return rows.map(r => {
    for (const k in r) if (r[k] === '') r[k] = null;
    return r;
  });
}

// Climate rating: rank each country's CO2 per person against every
// country in the same year. Lowest third Good, middle Fair, highest Poor.
// Tie rule: countries with exactly the same CO2 per person share the same
// rank, score and rating (rank = how many countries emit strictly less).
function climateRatings(emission) {
  const byYear = {};
  for (const e of emission) {
    if (e.co2_per_capita !== null) (byYear[e.recorded_year] ??= []).push(e);
  }
  const out = [];
  for (const year in byYear) {
    const list = byYear[year].sort((a, b) => a.co2_per_capita - b.co2_per_capita);
    list.forEach(e => {
      const rank = list.findIndex(x => x.co2_per_capita === e.co2_per_capita);
      const score = list.length > 1 ? 100 * (1 - rank / (list.length - 1)) : 50;
      const [rating, colour] =
        score >= 66 ? ['Good', 'green'] : score >= 33 ? ['Fair', 'amber'] : ['Poor', 'red'];
      out.push({ iso_code: e.iso_code, recorded_year: +year, score: +score.toFixed(1), rating, colour });
    });
  }
  return out;
}

// Insert rows 1000 at a time, using the object keys as column names.
async function insert(db, table, rows) {
  const cols = Object.keys(rows[0]);
  for (let i = 0; i < rows.length; i += 1000) {
    const chunk = rows.slice(i, i + 1000).map(r => cols.map(c => r[c]));
    await db.query(`INSERT INTO ${table} (${cols.join(', ')}) VALUES ?`, [chunk]);
  }
  console.log(`${table}: ${rows.length} rows loaded`);
}

async function main() {
  const country = readCsv('country_clean.csv');
  const emission = readCsv('emission_clean.csv').map(e => ({
    ...e, co2_per_capita: e.co2_per_capita === null ? null : Number(e.co2_per_capita),
  }));
  const energy = readCsv('energy_clean.csv');
  const population = readCsv('population_clean.csv').map(p => ({
    ...p, population: p.population === null ? null : Number(p.population),
  }));
  const temperature = readCsv('temperature_clean.csv').map(t => ({
    ...t, temperature_anomaly: t.temperature_anomaly === null ? null : Number(t.temperature_anomaly),
  }));
  const climate = climateRatings(emission);

  const db = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',          // XAMPP default: no password
    database: 'climatedata',
  });

  // Empty the tables so running this twice doesn't duplicate rows.
  // Child tables first, then country, so the foreign keys never complain.
  for (const t of ['climate', 'emission', 'energy', 'population', 'temperature', 'country']) await db.query(`DELETE FROM ${t}`);

  // Country first, because every other row points at a country's iso_code.
  await insert(db, 'country', country);
  await insert(db, 'emission', emission);
  await insert(db, 'energy', energy);
  await insert(db, 'population', population);
  await insert(db, 'temperature', temperature);
  await insert(db, 'climate', climate);

  await db.end();
  console.log('load complete');
}

main().catch(err => {
  console.error('Load failed:', err.message);
  process.exit(1);
});
