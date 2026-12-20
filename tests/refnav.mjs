import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
// Screenshots go next to the tests; the app is the folder above.
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'shots'); fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://127.0.0.1:8765';
const browser = await chromium.launch();
const errors = [];
const log = (label, s) => console.log(label.padEnd(44), s);
const navH = (pg) => pg.evaluate(() => Math.round(document.getElementById('ref-nav').getBoundingClientRect().height));

// phone: the tabs start hidden, slide open and shut
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push(e.message));
await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
await m.click('#btn-new'); await m.click('#type-dialog [data-type="block"]'); await m.click('#btn-checks');
await m.waitForTimeout(350);
log('phone: arrow strip shown / tabs height at start (open):', (await m.isVisible('#ref-sections')) + ' / ' + (await navH(m)));
await m.screenshot({ path: `${OUT}/refnav-default.png` });
await m.click('#ref-sections'); await m.waitForTimeout(350);
log('tap closes: tabs height:', await navH(m));
await m.screenshot({ path: `${OUT}/refnav-closed.png` });
await m.click('#ref-sections');
await m.waitForTimeout(100);
const mid = await navH(m);
await m.waitForTimeout(350);
log('tap: height mid-slide / when open:', mid + ' / ' + (await navH(m)));
log('aria-expanded when open:', await m.getAttribute('#ref-sections', 'aria-expanded'));
await m.screenshot({ path: `${OUT}/refnav-open.png` });
await m.click('#ref-nav .tab:has-text("Powers")'); await m.waitForTimeout(350);
log('picked Powers: tabs height / button filled:', (await navH(m)) + ' / ' + (await m.evaluate(() => document.getElementById('ref-sections').classList.contains('active'))));
log('only Powers shown:', await m.evaluate(() => [...document.querySelectorAll('#ref-body .ref-section h3')].map((h) => h.textContent).join(', ')));
await m.screenshot({ path: `${OUT}/refnav-picked.png` });
await m.click('#ref-sections'); await m.waitForTimeout(350);
await m.click('#ref-nav .tab:has-text("Powers")'); await m.waitForTimeout(350);
log('Powers again (all shown): filled / sections:', (await m.evaluate(() => document.getElementById('ref-sections').classList.contains('active'))) + ' / ' + (await m.locator('#ref-body .ref-section').count()));
await m.click('#ref-sections'); await m.waitForTimeout(350);
await m.click('#ref-sections'); await m.waitForTimeout(350);
log('button again closes: tabs height:', await navH(m));
await m.click('#ref-close');
await m.click('#btn-checks'); await m.waitForTimeout(350);
log('reopened: tabs out again:', (await navH(m)) > 100);

// PC: no button, tabs always there
const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
p.on('pageerror', (e) => errors.push('pc: ' + e.message));
await p.goto(`${BASE}/index.html`);
await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.click('#btn-checks');
log('PC: strip hidden / tabs height:', (await p.isHidden('#ref-sections')) + ' / ' + (await navH(p)));

console.log('errors:', errors.length ? errors : 'none');
await browser.close();
