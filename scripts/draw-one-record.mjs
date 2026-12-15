// Draws the One Record, Many Bells card image: one inbox file (the record) with
// three bells pointing at it. Colours come from the :root tokens in Base.astro,
// so a palette change is picked up by running this again.
//
//   node scripts/draw-one-record.mjs
//
// Writes public/images/one-record-many-bells.svg, then renders it at 1600x900
// with Chrome (puppeteer-core, /usr/bin/google-chrome, as screenshot.mjs uses)
// to public/images/one-record-many-bells.png. The PNG render embeds the site's
// own faces: Newsreader and Inter from node_modules/@fontsource-variable, and
// Source Code Pro from public/fonts.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'public', 'images');
const W = 1600;
const H = 900;

const base = readFileSync(join(ROOT, 'src', 'layouts', 'Base.astro'), 'utf8');
const root = base.match(/:root\s*{([^}]*)}/)?.[1] ?? '';
const token = (name) => {
  const m = root.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!m) throw new Error(`token --${name} not found in Base.astro`);
  return m[1];
};
const C = {
  bg: token('page'),
  surface: token('surface'),
  border: token('rule'),
  ink: token('ink'),
  soft: token('muted'),
  teal: token('accent'),
};

const DISPLAY = "'Newsreader', serif";
const TEXT = "'Inter', sans-serif";
const CODE = "'Source Code Pro', monospace";

// A bell centred on (x, y), about 120 px tall.
const bell = (x, y) => `
  <g transform="translate(${x} ${y})" fill="${C.surface}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round">
    <circle cx="0" cy="-52" r="8" />
    <path d="M -44 32 C -44 -8 -38 -44 0 -44 C 38 -44 44 -8 44 32 L 56 46 L -56 46 Z" />
    <circle cx="0" cy="58" r="10" fill="${C.ink}" stroke="none" />
  </g>`;

const bells = [
  { y: 200, label: 'console' },
  { y: 410, label: 'file wake' },
  { y: 620, label: 'Discord' },
];

// The record: a file with a folded corner.
const fx = 960;
const fy = 170;
const fw = 420;
const fh = 520;
const fold = 70;
const record = `
  <path d="M ${fx} ${fy} H ${fx + fw - fold} L ${fx + fw} ${fy + fold} V ${fy + fh} H ${fx} Z"
        fill="${C.surface}" stroke="${C.teal}" stroke-width="8" stroke-linejoin="round" />
  <path d="M ${fx + fw - fold} ${fy} V ${fy + fold} H ${fx + fw}"
        fill="none" stroke="${C.teal}" stroke-width="8" stroke-linejoin="round" />
  <text x="${fx + 44}" y="${fy + 84}" font-family="${CODE}" font-size="34" fill="${C.soft}">inbox/</text>
  <text x="${fx + 44}" y="${fy + 130}" font-family="${CODE}" font-size="34" fill="${C.ink}">msg.json</text>
  ${[0, 1, 2, 3, 4]
    .map((i) => {
      const w = [300, 250, 320, 210, 270][i];
      return `<rect x="${fx + 44}" y="${fy + 190 + i * 58}" width="${w}" height="18" rx="9" fill="${C.border}" />`;
    })
    .join('')}
  <text x="${fx + fw / 2}" y="${fy + fh + 100}" text-anchor="middle" font-family="${DISPLAY}"
        font-weight="500" font-size="68" fill="${C.teal}">the record</text>`;

// Dashed arrows from each bell's label to the left edge of the file.
const ax = 640;
const ends = [fy + 200, fy + 260, fy + 320];
const arrows = bells
  .map(
    (b, i) => `
  <path d="M ${ax} ${b.y} C ${ax + 160} ${b.y} ${fx - 200} ${ends[i]} ${fx - 30} ${ends[i]}"
        fill="none" stroke="${C.soft}" stroke-width="6" stroke-dasharray="18 14" stroke-linecap="round" />
  <path d="M ${fx - 44} ${ends[i] - 16} L ${fx - 14} ${ends[i]} L ${fx - 44} ${ends[i] + 16} Z" fill="${C.soft}" />`
  )
  .join('');

const bellRows = bells
  .map(
    (b) => `${bell(250, b.y - 6)}
  <text x="340" y="${b.y + 16}" font-family="${TEXT}" font-weight="500" font-size="48" fill="${C.ink}">${b.label}</text>`
  )
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.bg}" />
  <g transform="translate(0 -24)">
  ${arrows}
  ${bellRows}
  <text x="250" y="${fy + fh + 100}" text-anchor="middle" font-family="${DISPLAY}"
        font-weight="500" font-size="68" fill="${C.soft}">bells</text>
  ${record}
  </g>
</svg>
`;

mkdirSync(OUT, { recursive: true });
const svgPath = join(OUT, 'one-record-many-bells.svg');
const pngPath = join(OUT, 'one-record-many-bells.png');
writeFileSync(svgPath, svg);

const font = (family, weight, file) => {
  const data = readFileSync(join(ROOT, file)).toString('base64');
  return `@font-face { font-family: '${family}'; font-weight: ${weight}; src: url(data:font/woff2;base64,${data}) format('woff2'); }`;
};
const FS = 'node_modules/@fontsource-variable';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${font('Newsreader', '200 800', `${FS}/newsreader/files/newsreader-latin-opsz-normal.woff2`)}
${font('Inter', '100 900', `${FS}/inter/files/inter-latin-wght-normal.woff2`)}
${font('Source Code Pro', 400, 'public/fonts/SourceCodePro-Regular.woff2')}
html, body { margin: 0; background: ${C.bg}; }
svg { display: block; }
</style></head><body>${svg}</body></html>`;

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-first-run', '--hide-scrollbars', '--font-render-hinting=none'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  const missing = await page.evaluate(async () => {
    const fonts = ['500 68px "Newsreader"', '500 48px "Inter"', '400 34px "Source Code Pro"'];
    const loaded = await Promise.all(fonts.map((f) => document.fonts.load(f)));
    await document.fonts.ready;
    return fonts.filter((_, i) => loaded[i].length === 0);
  });
  if (missing.length) throw new Error(`fonts not loaded: ${missing.join(', ')}`);
  await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: W, height: H } });
} finally {
  await browser.close();
}
console.log('wrote', svgPath);
console.log('wrote', pngPath);
