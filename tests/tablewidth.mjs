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

// Every table in the Reference popup: is it wider than the space it sits in?
for (const [w, h, tag] of [[1280, 900, 'pc'], [390, 844, 'phone']]) {
    const p = await browser.newPage({ viewport: { width: w, height: h }, ...(w < 500 ? { hasTouch: true, isMobile: true } : {}) });
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(`${BASE}/index.html`); await p.evaluate(() => document.fonts.ready);
    await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.click('#btn-checks');
    const r = await p.evaluate(() => {
        const over = [];
        for (const t of document.querySelectorAll('#ref-body .ref-entry table')) {
            const box = t.closest('.table-wrap') || t.closest('.ref-entry');
            const extra = Math.round(t.getBoundingClientRect().width - box.clientWidth);
            if (extra > 1) over.push(`${t.closest('.ref-entry').querySelector('h4').textContent} (+${extra}px)`);
        }
        const tallest = [...document.querySelectorAll('#ref-body td:first-child')].reduce((m, td) => Math.max(m, td.getBoundingClientRect().height), 0);
        return { over, count: document.querySelectorAll('#ref-body .ref-entry table').length, tallest: Math.round(tallest) };
    });
    log(`${tag}: tables wider than their box`, `${r.over.length} of ${r.count}` + (r.over.length ? ': ' + r.over.slice(0, 8).join(', ') : ''));
    await p.fill('#ref-search', 'athletics'); await p.waitForTimeout(150);
    await p.evaluate(() => document.getElementById('ref-entry-athletics').scrollIntoView({ block: 'start' }));
    await p.screenshot({ path: `${OUT}/tablewidth-${tag}-athletics.png` });
    await p.fill('#ref-search', 'team checks'); await p.waitForTimeout(150);
    await p.evaluate(() => document.getElementById('ref-entry-team-checks').scrollIntoView({ block: 'start' }));
    await p.screenshot({ path: `${OUT}/tablewidth-${tag}-team.png` });
    await p.close();
}
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
