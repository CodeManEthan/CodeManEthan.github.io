// Build checks, run after `astro build`: no island on the first page, the copy
// sweep, the contrast floors and token equality, the preview tags on every
// emitted page with their images present under dist/, no noindex page in the
// sitemap, the image checks (alt text, referenced files, portrait sizes), and
// self-hosted fonts (no page or stylesheet asks Google Fonts for anything).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { sweep } from './check-copy.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const SITE = 'https://codemanethan.github.io';
let failures = 0;
const fail = (msg) => { failures++; console.log(`  FAIL ${msg}`); };

if (!existsSync(join(DIST, 'index.html'))) {
  console.log('dist/index.html missing: run astro build first');
  process.exit(1);
}

console.log('1. first page has no client island');
const home = readFileSync(join(DIST, 'index.html'), 'utf8');
if (home.includes('<astro-island')) fail('dist/index.html contains <astro-island');
if (home.includes('component-url=')) fail('dist/index.html contains component-url=');

console.log('2. copy sweep');
for (const h of sweep()) fail(`${h.file}: "${h.phrase}" in …${h.context}…`);

console.log('3. contrast floors and tokens (scripts/contrast.py)');
try {
  const out = execFileSync('python3', [join(ROOT, 'scripts', 'contrast.py')], { encoding: 'utf8' });
  console.log(out.replace(/^/gm, '   '));
} catch (e) {
  console.log((e.stdout ?? '').replace(/^/gm, '   '));
  fail('contrast.py exited non-zero');
}

console.log('4. preview tags on every page');
function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (name.endsWith('.html')) yield p;
  }
}
const OG = ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:image', 'og:url'];
const TW = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'];
let pages = 0;
for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(DIST, file);
  if (/http-equiv="refresh"/i.test(html)) continue; // Astro's redirect page
  pages++;
  const tag = (attr, name) => {
    const m = html.match(new RegExp(`<meta\\s+${attr}="${name.replace(':', '\\:')}"\\s+content="([^"]*)"`));
    return m?.[1];
  };
  for (const name of OG) {
    const v = tag('property', name);
    if (v === undefined || v === '') fail(`${rel}: missing ${name}`);
    else if ((name === 'og:image' || name === 'og:url') && !v.startsWith(SITE + '/')) fail(`${rel}: ${name} not absolute under ${SITE}: ${v}`);
  }
  for (const name of TW) {
    const v = tag('name', name);
    if (v === undefined || v === '') fail(`${rel}: missing ${name}`);
    else if (name === 'twitter:image' && !v.startsWith(SITE + '/')) fail(`${rel}: ${name} not absolute: ${v}`);
  }
  for (const v of [tag('property', 'og:image'), tag('name', 'twitter:image')]) {
    if (!v) continue;
    const local = join(DIST, v.slice(SITE.length));
    if (!existsSync(local)) fail(`${rel}: image not in dist: ${v}`);
  }
}
console.log(`   ${pages} page(s) checked`);

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? (m[2] ?? m[3]) : undefined;
};
const decode = (s) => s
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

console.log('5. sitemap and robots: no noindex page in the sitemap');
const ROBOTS = join(DIST, 'robots.txt');
if (!existsSync(join(DIST, 'sitemap-index.xml'))) fail('dist/sitemap-index.xml missing');
if (!existsSync(ROBOTS)) fail('dist/robots.txt missing');
else if (!readFileSync(ROBOTS, 'utf8').includes(`Sitemap: ${SITE}/sitemap-index.xml`)) fail(`dist/robots.txt does not name ${SITE}/sitemap-index.xml`);
// "/" is index.html, a path ending in "/" is <path>index.html, any other path is the file itself.
const urlToFile = (loc) => {
  const path = decodeURIComponent(loc.slice(SITE.length));
  if (path === '/' || path === '') return join(DIST, 'index.html');
  return join(DIST, path.endsWith('/') ? `${path}index.html` : path);
};
const hasNoindex = (html) => [...html.matchAll(/<meta\b[^>]*>/gi)].some(([tag]) =>
  (attr(tag, 'name') ?? '').toLowerCase() === 'robots'
  && (attr(tag, 'content') ?? '').toLowerCase().split(/[\s,]+/).includes('noindex'));
let urls = 0;
for (const name of readdirSync(DIST).filter((n) => /^sitemap-.*\.xml$/.test(n))) {
  const xml = readFileSync(join(DIST, name), 'utf8');
  for (const [, loc] of xml.matchAll(/<loc>([^<]*)<\/loc>/g)) {
    if (/^sitemap-.*\.xml$/.test(loc.slice(SITE.length + 1))) continue; // index entry
    urls++;
    if (!loc.startsWith(SITE + '/')) { fail(`${name}: URL not under ${SITE}: ${loc}`); continue; }
    const file = urlToFile(loc);
    if (!existsSync(file) || !statSync(file).isFile()) fail(`${name}: ${loc} has no file (${relative(DIST, file)})`);
    else if (hasNoindex(readFileSync(file, 'utf8'))) fail(`${name}: ${loc} carries noindex`);
  }
}
console.log(`   ${urls} URL(s) checked`);

console.log('6. images: alt text, files present, portrait sizes');
const PROJECTS = join(ROOT, 'src', 'content', 'projects');
const titles = new Set();
const referenced = new Set(existsSync(join(ROOT, 'public', 'Ethan-Plunk-Resume.pdf')) ? ['/Ethan-Plunk-Resume.pdf'] : []);
for (const name of readdirSync(PROJECTS).filter((n) => n.endsWith('.md'))) {
  const fm = readFileSync(join(PROJECTS, name), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const field = (k) => {
    const v = fm.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm'))?.[1].trim();
    return v ? v.replace(/^(["'])(.*)\1$/, '$2') : undefined;
  };
  const title = field('title');
  if (title) titles.add(title);
  for (const k of ['image', 'screenshot', 'headerImage']) {
    const v = field(k);
    if (!v) continue;
    if (!field(k === 'headerImage' ? 'headerAlt' : 'alt')) fail(`projects/${name}: has ${k} but no ${k === 'headerImage' ? 'headerAlt' : 'alt'}`);
    if (v.startsWith('/')) referenced.add(v);
  }
}
const scanned = [join(DIST, 'index.html'), ...htmlFiles(join(DIST, 'projects'))];
for (const file of scanned) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(DIST, file);
  for (const [tag] of html.matchAll(/<(?:img|source)\b[^>]*>/gi)) {
    for (const v of [attr(tag, 'src'), ...(attr(tag, 'srcset') ?? '').split(',').map((s) => s.trim().split(/\s+/)[0])]) {
      if (v && v.startsWith('/') && !v.startsWith('//')) referenced.add(v.split(/[?#]/)[0]);
    }
    if (!/^<img/i.test(tag)) continue;
    const alt = attr(tag, 'alt');
    if (alt === undefined) continue;
    const a = decode(alt);
    for (const t of titles) {
      if (a === t || a === `${t} screenshot`) fail(`${rel}: <img> alt is only a project title: "${a}"`);
    }
  }
}
for (const p of referenced) {
  if (!existsSync(join(DIST, decodeURIComponent(p)))) fail(`referenced file not in dist: ${p}`);
}
// The hero portraits: the card and the split photo stay under 100 KB, the round face under 30 KB.
for (const [file, limit] of [['hero-card.webp', 100_000], ['hero-split.webp', 100_000], ['hero-face.webp', 30_000]]) {
  const p = join(DIST, file);
  if (!existsSync(p)) fail(`dist/${file} missing`);
  else if (statSync(p).size >= limit) fail(`dist/${file} is ${statSync(p).size} bytes, limit ${limit}`);
}
console.log(`   ${referenced.size} file(s), ${scanned.length} page(s) checked`);

console.log('7. fonts are self-hosted');
const googleFonts = /fonts\.(googleapis|gstatic)\.com/;
let assets = 0;
for (const file of [...htmlFiles(DIST), ...(function* css(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* css(p);
    else if (name.endsWith('.css')) yield p;
  }
})(DIST)]) {
  assets++;
  if (googleFonts.test(readFileSync(file, 'utf8'))) fail(`${relative(DIST, file)} refers to Google Fonts`);
}
console.log(`   ${assets} page(s) and stylesheet(s) checked`);

console.log(failures ? `\ncheck: ${failures} failure(s)` : '\ncheck: all green');
process.exit(failures ? 1 : 0);
