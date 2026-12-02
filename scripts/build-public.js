// Copies the website's files into public/ for Vercel.
// Vercel serves static files only from public/ (it ignores express.static in server.js).
// The folders keep their names, so /HTML/Mainpage.html and the pages' ../CSS, ../js links
// work the same as locally.
//
// public/ IS committed: Vercel decides which static files to serve from the repo before the
// build runs, so a public/ made only during the build is never served. After changing
// anything in HTML, CSS, js, assets or images, run `npm run build` and commit public/ too.
// (Vercel also runs this as its build step, which keeps the served files up to date.)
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
