// tests/unit-a11y.js
// Accessibility menu (js/a11y.js + CSS/a11y.css): colour palette, text size and readable font.
// Loads real pages into a fake browser (jsdom), uses the menu the way a user would,
// and checks the page settings, saved settings and chart colours.
//
//   A1  Menu appears in the header on both header layouts (Mainpage.html and Rank.html)
//   A2  Each setting changes the page and is announced to screen readers
//   A3  Settings are saved and applied on the next page before it is drawn
//   A4  Charts are recoloured when the palette changes
//   A5  Reset, Escape and broken saved data
//
// Needs jsdom once:  npm install
// Run with:          npm run test:a11y   (or node tests/unit-a11y.js)

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const A11Y_JS = fs.readFileSync(path.join(ROOT, 'js', 'a11y.js'), 'utf8');

// Opens a page with an optional saved setting, runs js/a11y.js like the <head> script does,
// and reports what <html> looked like straight away (before DOMContentLoaded).
async function openPage(file, saved) {
  const html = fs.readFileSync(path.join(ROOT, 'HTML', file), 'utf8');
  const dom = new JSDOM(html, { runScripts: 'outside-only', url: `http://localhost/HTML/${file}` });
  const { window } = dom;
  if (saved !== undefined) window.localStorage.setItem('cf-a11y', saved);
  window.eval(A11Y_JS);
  const attrsBeforeLoad = attrs(window);
  await new Promise(r => window.setTimeout(r, 0)); // let DOMContentLoaded build the menu
  return { window, doc: window.document, attrsBeforeLoad };
}
const attrs = window => ['data-palette', 'data-text-size', 'data-font']
  .map(a => window.document.documentElement.getAttribute(a)).join(' / ');
const saved = window => window.localStorage.getItem('cf-a11y');
const status = doc => doc.querySelector('.cf-a11y-status').textContent;
function choose(window, id) {
  const input = window.document.getElementById(id);
  input.click(); // a real click: ticks the radio/checkbox and fires "change"
}

// ---------- output helpers (same layout as the other unit tests) ----------

const results = [];
let currentSection = 'Setup';
const LINE = '='.repeat(72);
const RULE = '-'.repeat(72);
const tag = ok => (ok ? 'PASS' : 'FAIL');
function section(id, text) { currentSection = id; console.log(`\n${id}  ${text}\n${RULE}`); }
function group(text) { console.log(`\n  ${text}`); }
function check(msg, ok, got) {
  results.push({ section: currentSection, ok });
  console.log(`    ${tag(ok)}  ${msg}${ok || got === undefined ? '' : `   (got: ${JSON.stringify(got)})`}`);
}

async function runTests() {
  // ---------- A1 ----------
  section('A1', 'Menu appears in the header on both header layouts');
  for (const file of ['Mainpage.html', 'Rank.html']) {
    group(file);
    const { doc } = await openPage(file);
    const menu = doc.querySelector('body > header .cf-a11y-menu');
    check('Menu is inside the page header', !!menu);
    check('Menu sits straight after the navigation', menu && menu.previousElementSibling?.tagName === 'NAV');
    check('Button has a screen-reader name', menu?.querySelector('summary')?.getAttribute('aria-label') === 'Accessibility settings');
    check('3 colour options, 3 text sizes, 1 font toggle',
      doc.querySelectorAll('input[name="cf-a11y-palette"]').length === 3 &&
      doc.querySelectorAll('input[name="cf-a11y-textSize"]').length === 3 &&
      !!doc.getElementById('cf-a11y-font-toggle'));
    check('Every option has a label', [...menu.querySelectorAll('input')].every(i => i.labels.length > 0));
    check('Options are grouped with a legend', [...menu.querySelectorAll('fieldset')].every(f => f.querySelector('legend')));
  }

  // ---------- A2 ----------
  section('A2', 'Each setting changes the page and is announced');
  const page = await openPage('Mainpage.html');
  const w = page.window, doc = page.doc;
  check(`Defaults on first visit: ${attrs(w)}`, attrs(w) === 'default / normal / default');

  group('Colours');
  choose(w, 'cf-a11y-palette-redgreen');
  check('Red-green safe sets data-palette="redgreen"', doc.documentElement.dataset.palette === 'redgreen');
  check(`Announced: "${status(doc)}"`, status(doc) === 'Colours: Red-green safe.');
  check('cfColors() gives the red-green chart colours', w.cfColors().series[0] === '#0072B2', w.cfColors());
  choose(w, 'cf-a11y-palette-blueyellow');
  check('Blue-yellow safe sets data-palette="blueyellow"', doc.documentElement.dataset.palette === 'blueyellow');

  group('Text size');
  choose(w, 'cf-a11y-textSize-larger');
  check('A++ sets data-text-size="larger"', doc.documentElement.dataset.textSize === 'larger');
  check(`Announced: "${status(doc)}"`, status(doc) === 'Text size: Larger text.');
  const css = fs.readFileSync(path.join(ROOT, 'CSS', 'a11y.css'), 'utf8');
  check('CSS makes "larger" 125% of normal size', /html\[data-text-size="larger"\]\s*\{\s*font-size:\s*125%/.test(css));
  const pxFontSizes = fs.readdirSync(path.join(ROOT, 'CSS'))
    .flatMap(f => (fs.readFileSync(path.join(ROOT, 'CSS', f), 'utf8').match(/font-size\s*:[^;}]*\dpx/g) || []));
  check('No page CSS uses px font sizes (they would not grow)', pxFontSizes.length === 0, pxFontSizes.slice(0, 3));

  group('Reading font');
  choose(w, 'cf-a11y-font-toggle');
  check('Ticking it sets data-font="readable"', doc.documentElement.dataset.font === 'readable');
  check('The readable font is loaded', !!doc.getElementById('cf-a11y-font'));
  check(`Announced: "${status(doc)}"`, status(doc) === 'Easier-to-read font on.');

  // ---------- A3 ----------
  section('A3', 'Settings are saved and applied on the next page before it is drawn');
  const stored = saved(w);
  check(`Saved in this browser: ${stored}`, stored === '{"palette":"blueyellow","textSize":"larger","font":"readable","language":"en"}');
  const next = await openPage('Rank.html', stored);
  check(`Next page has them before the page draws: ${next.attrsBeforeLoad}`,
    next.attrsBeforeLoad === 'blueyellow / larger / readable');
  check('Menu on the next page shows the saved choices',
    next.doc.getElementById('cf-a11y-palette-blueyellow').checked &&
    next.doc.getElementById('cf-a11y-textSize-larger').checked &&
    next.doc.getElementById('cf-a11y-font-toggle').checked);

  // ---------- A4 ----------
  section('A4', 'Charts are recoloured when the palette changes');
  // Chart.js can't draw in jsdom, so this is a stand-in with the same shape (instances, datasets, update()).
  const charts = await openPage('Mainpage.html');
  let updates = 0;
  const tagged = { cfColor: 'series1', borderColor: '#2563eb' };
  const bar = { cfColor: 'bar', borderColor: '#16803c' };
  const plain = { borderColor: '#16803c' };
  charts.window.Chart = { instances: {
    0: { data: { datasets: [tagged, bar] }, update: () => updates++ },
    1: { data: { datasets: [plain] }, update: () => updates++ },
  } };
  choose(charts.window, 'cf-a11y-palette-redgreen');
  check(`Comparison line 2 recoloured: ${tagged.borderColor}`, tagged.borderColor === '#E69F00' && tagged.backgroundColor === '#E69F00');
  check(`Energy bar recoloured: ${bar.borderColor}`, bar.borderColor === '#0072B2');
  check('Single-colour chart left alone', plain.borderColor === '#16803c');
  check('Only the chart that changed is redrawn', updates === 1, updates);
  choose(charts.window, 'cf-a11y-palette-default');
  check(`Default puts the original colour back: ${tagged.borderColor}`, tagged.borderColor === '#2563eb');

  // ---------- A5 ----------
  section('A5', 'Reset, Escape and broken saved data');
  group('Reset');
  next.doc.querySelector('.cf-a11y-reset').click();
  check(`Everything back to default: ${attrs(next.window)}`, attrs(next.window) === 'default / normal / default');
  check('Menu shows the defaults again',
    next.doc.getElementById('cf-a11y-palette-default').checked && !next.doc.getElementById('cf-a11y-font-toggle').checked);
  check(`Announced: "${status(next.doc)}"`, status(next.doc) === 'Settings reset to default.');

  group('Escape');
  const menu = next.doc.querySelector('.cf-a11y-menu');
  menu.open = true;
  next.doc.getElementById('cf-a11y-textSize-large').dispatchEvent(
    new next.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  check('Escape closes the menu', !menu.open);
  check('Focus goes back to the menu button', next.doc.activeElement === menu.querySelector('summary'));

  group('Broken saved data');
  for (const bad of ['not json', '{"palette":"purple","textSize":"huge"}', 'null']) {
    let ok = true, result = '';
    try { result = (await openPage('Mainpage.html', bad)).attrsBeforeLoad; } catch (e) { ok = false; result = e.message; }
    check(`Saved ${JSON.stringify(bad)} falls back to defaults`, ok && result === 'default / normal / default', result);
  }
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

async function main() {
  console.log(`${LINE}\n  Accessibility menu tests - js/a11y.js\n${LINE}`);
  await runTests();
  process.exit(printSummary() ? 1 : 0);
}

main();
