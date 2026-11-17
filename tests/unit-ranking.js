// tests/unit-ranking.js
// Test log case U02: the Rankings page's real filter and sort code (js/ranking.js),
// run on a small made-up dataset instead of the real data.
// It loads HTML/Rank.html into a fake browser (jsdom), swaps getRankings() for the
// fixture below, then ticks filters and sorts exactly as a user would.
//
// Needs jsdom once:  npm install --save-dev jsdom
// Run with:          node tests/unit-ranking.js

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');

// Scores 0, 50 and 100, two countries tied on 100, across two regions.
// Ranks are given the same way js/data.js gives them: score high to low, ties A to Z.
const FIXTURE = [
  { countryCode: 'aa', countryName: 'Aland', region: 'Europe', score: 100, rating: 'Good', rank: 1 },
  { countryCode: 'bb', countryName: 'Borea', region: 'Asia',   score: 100, rating: 'Good', rank: 2 },
  { countryCode: 'cc', countryName: 'Cadia', region: 'Europe', score: 50,  rating: 'Fair', rank: 3 },
  { countryCode: 'dd', countryName: 'Doria', region: 'Asia',   score: 0,   rating: 'Poor', rank: 4 },
];
const before = JSON.stringify(FIXTURE);

const html = fs.readFileSync(path.join(ROOT, 'HTML', 'Rank.html'), 'utf8');
const dom = new JSDOM(html, { runScripts: 'outside-only' });
const { window } = dom;
const doc = window.document;
window.getRankingYears = () => [2024];
window.getRankings = () => FIXTURE.map(c => ({ ...c }));
window.eval(fs.readFileSync(path.join(ROOT, 'js', 'ranking.js'), 'utf8'));

// Helpers that act like a user.
const $ = s => doc.querySelector(s);
const fire = (el, type) => el.dispatchEvent(new window.Event(type, { bubbles: true }));
const shown = () => [...doc.querySelectorAll('#ranking-rows tr:not(.region-row) a')].map(a => a.textContent);
const message = () => $('#ranking-message').textContent;
function tick(container, value, on = true) { const i = $(`${container} input[value="${value}"]`); i.checked = on; fire(i, 'input'); }
function score(low, high) { $('#score-low').value = low; fire($('#score-low'), 'input'); $('#score-high').value = high; fire($('#score-high'), 'input'); }
function sort(value) { const i = $(`#ranking-sort input[value="${value}"]`); i.checked = true; fire(i, 'change'); }
function clear() { $('#clear-filters').click(); }

const checks = [];
const check = (msg, ok, got) => checks.push({ msg, ok, got });

check('Default shows all four, score high to low', shown().join() === 'Aland,Borea,Cadia,Doria', shown());
check('Default message counts all four', message() === '4 countries ranked for 2024.', message());

score(100, 100);
check('Score 100 to 100 keeps both tied countries', shown().join() === 'Aland,Borea', shown());
score(0, 0);
check('Score 0 to 0 keeps the zero score (lower end included)', shown().join() === 'Doria', shown());
clear();

tick('#rating-filters', 'Good');
check('Rating Good shows only Good', shown().join() === 'Aland,Borea', shown());
check('Message says how many are showing', message() === 'Showing 2 of 4 countries for 2024.', message());
clear();

tick('#region-filters', 'Asia');
check('Region Asia shows only Asia', shown().join() === 'Borea,Doria', shown());
check('Region filter adds a region heading', doc.querySelectorAll('#ranking-rows tr.region-row').length === 1);
clear();

tick('#rating-filters', 'Good'); score(0, 0);
check('No matches gives a clear message', shown().length === 0 && message() === 'No countries match these filters for 2024.', message());
clear();
check('Clear filters brings all four back', shown().length === 4, shown());

sort('score-asc');
check('Score low to high reverses the order', shown().join() === 'Doria,Cadia,Borea,Aland', shown());
sort('name-desc');
check('Country Z to A', shown().join() === 'Doria,Cadia,Borea,Aland', shown());
check('Only one sort is ticked at a time', doc.querySelectorAll('#ranking-sort input:checked').length === 1);

check('The fixture data was not changed', JSON.stringify(FIXTURE) === before);

let failed = 0;
for (const c of checks) {
  if (!c.ok) failed++;
  console.log(`${c.ok ? 'PASS' : 'FAIL'}  ${c.msg}${c.ok ? '' : '   got: ' + JSON.stringify(c.got)}`);
}
console.log(`\n${checks.length - failed} of ${checks.length} passed`);
process.exit(failed ? 1 : 0);
