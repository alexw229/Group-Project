// tests/compare-snapshots.js
// Checks that two people building the database from the same repo get
// exactly the same data. Compares two climate-data.js files, ignoring
// only the export date.
//
// Run with: npm run compare -- path/to/other-climate-data.js
// (with no path it compares js/climate-data.js against js/climate-data.other.js)

const path = require('path');
const { readSnapshot } = require('./validate-data');

const ROOT = path.join(__dirname, '..');
const a = path.join(ROOT, 'js', 'climate-data.js');
const b = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'js', 'climate-data.other.js');

const A = readSnapshot(a), B = readSnapshot(b);
let differences = 0;

for (const t of ['country', 'emission', 'energy', 'population', 'temperature', 'climate'].filter(t => A[t] || B[t])) {
  const rowKey = r => r.iso_code + (r.recorded_year !== undefined ? '|' + r.recorded_year : '');
  const mapB = new Map((B[t] || []).map(r => [rowKey(r), r]));
  const diffs = [];
  if ((A[t] || []).length !== (B[t] || []).length) diffs.push(`row count ${A[t].length} vs ${B[t].length}`);
  for (const r of A[t] || []) {
    const o = mapB.get(rowKey(r));
    if (!o) { diffs.push(`${rowKey(r)} missing from the other file`); continue; }
    for (const c of Object.keys(r)) {
      if (c === 'id') continue; // auto-numbered by MySQL, not data
      if (JSON.stringify(r[c]) !== JSON.stringify(o[c])) diffs.push(`${rowKey(r)} ${c}: ${r[c]} vs ${o[c]}`);
    }
  }
  differences += diffs.length;
  console.log(`${diffs.length ? 'DIFF' : 'SAME'}  ${t}: ${(A[t] || []).length} rows`);
  diffs.slice(0, 5).forEach(d => console.log(`        ${d}`));
}

console.log(`\nExported ${A.exportedAt} vs ${B.exportedAt}`);
console.log(differences ? `${differences} differences found` : 'Identical apart from the export date');
process.exit(differences ? 1 : 0);
