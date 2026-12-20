import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
// Screenshots go next to the tests; the app is the folder above.
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'shots'); fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://127.0.0.1:8765';
const browser = await chromium.launch();
const errors = [];
const log = (label, s) => console.log(label.padEnd(46), s);

// The Reference on a phone: scrolled to the very end, the last entry must sit
// fully inside the popup, with some room below it. (A test browser has no
// address bar, so this checks the sizing, not the bar itself.)
for (const [w, h] of [[390, 844], [375, 667], [360, 740]]) {
    const m = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true });
    m.on('pageerror', (e) => errors.push(e.message));
    await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
    await m.click('#btn-new'); await m.click('#type-dialog [data-type="block"]'); await m.click('#btn-checks');
    for (const filter of ['', 'Complications']) {
        if (filter) { await m.click(`#ref-nav .tab:has-text("${filter}")`); await m.waitForTimeout(350); }
        const r = await m.evaluate(() => {
            const body = document.getElementById('ref-body');
            body.scrollTop = body.scrollHeight;
            const d = document.getElementById('ref-dialog').getBoundingClientRect();
            const entries = body.querySelectorAll('.ref-entry');
            const last = entries[entries.length - 1].getBoundingClientRect();
            return { dialogH: Math.round(d.height), screenH: innerHeight, room: Math.round(Math.min(d.bottom, body.getBoundingClientRect().bottom) - last.bottom), lastName: entries[entries.length - 1].querySelector('h4').textContent };
        });
        log(`${w}x${h} ${filter || 'all'}:`, `dialog ${r.dialogH} of ${r.screenH} | last "${r.lastName}" ends ${r.room}px above the bottom`);
        if (r.room < 0) errors.push(`${w}x${h} ${filter || 'all'}: last entry cut off by ${-r.room}px`);
    }
    if (w === 390) { await m.waitForTimeout(100); await m.screenshot({ path: `${OUT}/refend-phone.png` }); }
    await m.close();
}
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
