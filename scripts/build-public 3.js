// Copies the website's files into public/ for Vercel.
// Vercel serves static files only from public/ (it ignores express.static in server.js),
// so this runs as the build step there (`npm run build`). The folders keep their names,
// so /HTML/Mainpage.html and the pages' ../CSS, ../js links work the same as locally.
// public/ is a build output and is not committed (see .gitignore).
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public');
const FOLDERS = ['HTML', 'CSS', 'js', 'assets', 'images'];

fs.rmSync(OUT, { recursive: true, force: true });
for (const folder of FOLDERS) {
  fs.cpSync(path.join(ROOT, folder), path.join(OUT, folder), { recursive: true });
}
// Opening the site's root address goes to the home page.
fs.writeFileSync(
  path.join(OUT, 'index.html'),
  '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/HTML/Mainpage.html">' +
    '<title>ClimaFlo</title><a href="/HTML/Mainpage.html">Go to ClimaFlo</a>\n'
);
console.log(`Copied ${FOLDERS.join(', ')} into public/ for Vercel.`);
