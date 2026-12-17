// Renders the named cards in cards/ (everything outside the numbered card1..16 series that render.js covers)
// at 1600x900 @2x → 3200x1800 PNG.
//
//   node render-cards.js                     → every named card, light   → output/light/<name>-light.png
//   THEME=dark node render-cards.js          → every named card, dark    → output/dark/<name>-dark.png
//   node render-cards.js qa-9-take-over x-1000   → only the cards you list
//
// Named cards: the Product Q&A series (qa-*.html, shares qa.css) plus one-off posters
// (gift-v2, x-1000, release, day-1024). Dark mode uses the same token override as render.js.
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const THEME = process.env.THEME === 'dark' ? 'dark' : 'light';
const DARK_VARS = `:root {
  --bg: #0c0b12; --raise: #16141f; --line: #262336;
  --violet: #7c3aed; --violet-2: #a78bfa;
  --paper: #f2f0fa; --dim: #8b8799; --live: #34d399;
}`;

const ONE_OFFS = ['gift-v2', 'gift-en', 'gift-zh', 'x-1000', 'release', 'day-1024', 'byok-forecast', 'gateway-history', 'proxy', 'aqua-splash-post'];

(async () => {
  const cardsDir = path.resolve(__dirname, 'cards');
  const qa = fs.readdirSync(cardsDir)
    .filter(f => /^qa-\d+-[\w-]+\.html$/.test(f))
    .map(f => f.replace(/\.html$/, ''))
    .sort((a, b) => parseInt(a.split('-')[1], 10) - parseInt(b.split('-')[1], 10));
  const all = [...qa, ...ONE_OFFS];
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter(n => !all.includes(n));
  if (unknown.length) { console.error(`unknown card(s): ${unknown.join(', ')}\navailable: ${all.join(', ')}`); process.exit(1); }
  const names = wanted.length ? wanted : all;

  const outDir = path.resolve(__dirname, 'output', THEME);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  for (const name of names) {
    await page.goto('file://' + path.join(cardsDir, `${name}.html`), { waitUntil: 'networkidle' });
    if (THEME === 'dark') await page.addStyleTag({ content: DARK_VARS });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, `${name}-${THEME}.png`) });
    console.log(`${name}-${THEME}.png done`);
  }
  await browser.close();
})();
