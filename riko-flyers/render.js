const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = process.argv[2]; const names = process.argv.slice(3);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  for (const n of names) {
    await p.goto('file://' + path.join(dir, n + '.html')); await p.waitForTimeout(400);
    await p.screenshot({ path: `path.join(dir, n + '.png')` });
    const over = await p.evaluate(() => { const pg = document.querySelector('.page'); const f = document.querySelector('.footer'); return {footerBottom: f.getBoundingClientRect().bottom, scrollH: pg.scrollHeight, h: pg.clientHeight}; });
    console.log(n, JSON.stringify(over));
    await p.pdf({ path: path.join(dir, n + '.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  }
  await b.close();
})();
