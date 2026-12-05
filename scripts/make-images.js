/**
 * Turns the drawings in assets/art/*.svg into the PNG files the app uses
 * (app icon, splash screen, header picture, favicon, tab icons).
 *
 * You only need this if you change one of the SVG drawings.
 *
 * One-time setup:   npm install --no-save playwright && npx playwright install chromium
 * Then run:         node scripts/make-images.js
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const bird = read('assets/art/bird.svg');
const checklist = read('assets/art/tab-checklist.svg');
const budget = read('assets/art/tab-budget.svg');

// Soft pink background used behind the bird on the app icon.
const ICON_BACKGROUND = 'radial-gradient(circle at 50% 42%, #FFF6F9 0%, #FDE3EC 55%, #F8CADB 100%)';

// [output file, square size in px, svg, how much of the square the drawing fills, background]
const outputs = [
  ['assets/images/icon.png', 1024, bird, 0.92, ICON_BACKGROUND],
  ['assets/images/favicon.png', 48, bird, 1, ICON_BACKGROUND],
  ['assets/images/splash-icon.png', 512, bird, 1, null],
  ['assets/images/bird-header.png', 480, bird, 1, null],
  // Android keeps the middle ~66% of the foreground visible, so shrink the bird.
  ['assets/images/android-icon-foreground.png', 512, bird, 0.7, null],
  ['assets/images/android-icon-background.png', 512, '', 1, '#FDE3EC'],
  ['assets/images/tabIcons/checklist.png', 24, checklist, 1, null],
  ['assets/images/tabIcons/checklist@2x.png', 48, checklist, 1, null],
  ['assets/images/tabIcons/checklist@3x.png', 72, checklist, 1, null],
  ['assets/images/tabIcons/budget.png', 24, budget, 1, null],
  ['assets/images/tabIcons/budget@2x.png', 48, budget, 1, null],
  ['assets/images/tabIcons/budget@3x.png', 72, budget, 1, null],
];

(async () => {
  const browser = await chromium.launch();
  for (const [file, size, svg, scale, background] of outputs) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    const inner = Math.round(size * scale);
    const sized = svg.replace('<svg ', `<svg width="${inner}" height="${inner}" `);
    await page.setContent(`
      <html><body style="margin:0;width:${size}px;height:${size}px;display:flex;
        align-items:center;justify-content:center;background:${background ?? 'transparent'}">
        ${sized}
      </body></html>`);
    await page.screenshot({ path: path.join(root, file), omitBackground: !background });
    await page.close();
    console.log('made', file);
  }
  await browser.close();
})();
