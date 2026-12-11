// Builds media/Miles-Greenberg-Resume.pdf from resume/resume.html.
// Run from the repo root:  node resume/build.js
// Needs Playwright with Chromium (npm i -g playwright && npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const src = 'file://' + path.resolve(__dirname, 'resume.html');
  const out = path.resolve(__dirname, '..', 'media', 'Miles-Greenberg-Resume.pdf');
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto(src, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const pages = await p.evaluate(() => {
    const h = document.querySelector('.page').getBoundingClientRect().height;
    return h / (11 * 96 - 2 * 0.42 * 96);
  });
  if (pages > 1) console.warn(`WARNING: content is ${(pages * 100).toFixed(0)}% of one page; it will spill to a second page.`);
  await p.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  await b.close();
  console.log('wrote', out);
})();
