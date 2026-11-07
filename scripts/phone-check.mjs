// Phone-width check against a running copy of the site.
//
//   node scripts/phone-check.mjs http://localhost:4392
//
// Loads / and every /projects/<slug>/ at 360, 390, 820 and 1440 wide and fails on:
//   - horizontal scroll (the page is wider than the viewport),
//   - a hidden Projects link in the header below 480 wide,
//   - a hero with no visible headshot, at any width (the / page only).
// Slugs come from src/content/projects/. Needs Chrome at /usr/bin/google-chrome, so it
// isn't part of CI; run it against `astro preview` before a push.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const base = process.argv[2];
if (!base) {
  console.error('usage: node scripts/phone-check.mjs <base-url>');
  process.exit(2);
}

const widths = [360, 390, 820, 1440];
const slugs = fs
  .readdirSync('src/content/projects')
  .filter((f) => f.endsWith('.md'))
  .map((f) => path.basename(f, '.md'))
  .sort();
const paths = ['/', ...slugs.map((s) => `/projects/${s}/`)];

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-first-run', '--hide-scrollbars'],
});

let failures = 0;
try {
  for (const width of widths) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    // A fresh load at each width, so the picture element picks its file again.
    await page.setCacheEnabled(false);
    for (const p of paths) {
      const url = new URL(p, base).href;
      const res = await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
      const problems = [];
      if (!res || res.status() >= 400) problems.push(`status ${res ? res.status() : 'none'}`);

      const r = await page.evaluate(() => {
        const visible = (el) => {
          if (!el) return false;
          const cs = getComputedStyle(el);
          const box = el.getBoundingClientRect();
          return (
            cs.display !== 'none' &&
            cs.visibility !== 'hidden' &&
            Number(cs.opacity) > 0 &&
            box.width > 0 &&
            box.height > 0 &&
            box.left >= 0 &&
            box.right <= document.documentElement.clientWidth
          );
        };
        const doc = document.documentElement;
        const projects = [...document.querySelectorAll('.site-header a')].find(
          (a) => a.textContent.trim() === 'Projects'
        );
        const hero = document.querySelector('.hero');
        const photo = hero && hero.querySelector('img');
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          projectsVisible: visible(projects),
          hasHero: Boolean(hero),
          photoVisible: Boolean(photo) && visible(photo) && photo.complete && photo.naturalWidth > 0,
          photoSrc: photo ? photo.currentSrc.replace(location.origin, '') : '',
          photoSize: photo ? `${Math.round(photo.getBoundingClientRect().width)}x${Math.round(photo.getBoundingClientRect().height)}` : '',
        };
      });

      if (r.scrollWidth > r.clientWidth) problems.push(`horizontal scroll (${r.scrollWidth} > ${r.clientWidth})`);
      if (width < 480 && !r.projectsVisible) problems.push('header Projects link hidden');
      if (p === '/' && !r.hasHero) problems.push('no hero');
      if (p === '/' && r.hasHero && !r.photoVisible) problems.push('hero headshot not visible');

      const extra = p === '/' && r.photoVisible ? `  headshot ${r.photoSize} ${r.photoSrc}` : '';
      if (problems.length) {
        failures++;
        console.log(`FAIL ${width} ${p}: ${problems.join('; ')}`);
      } else {
        console.log(`ok   ${width} ${p}${extra}`);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}

console.log(failures ? `\n${failures} failing page(s)` : `\nall ${widths.length * paths.length} pages pass`);
process.exit(failures ? 1 : 0);
