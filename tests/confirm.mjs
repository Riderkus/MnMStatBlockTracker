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
const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
let native = 0; p.on('dialog', (d) => { native++; d.dismiss(); });   // the browser's own popups must not appear any more
await p.goto(`${BASE}/index.html`);
await p.evaluate(() => document.fonts.ready);
const open = () => p.evaluate(() => document.getElementById('ask-dialog').open);
const dlg = () => p.evaluate(() => ({ title: document.getElementById('ask-title').textContent, buttons: [...document.querySelectorAll('#ask-buttons .btn')].map((b) => b.textContent).join(', '), focused: document.activeElement.textContent }));
const names = () => p.evaluate(() => [...document.querySelectorAll('.block-item .name')].map((n) => n.textContent).join(', ') || '(none)');
const click = (label) => p.click(`#ask-buttons .btn:text-is("${label}")`);

await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.fill('#f-name', 'Alpha');
await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.fill('#f-name', 'Beta');
await p.waitForTimeout(400);

// delete: Cancel, Esc and the backdrop all keep the block; Delete deletes
await p.click('#btn-delete');
log('delete: dialog / title / buttons / focus:', (await open()) + ' / ' + JSON.stringify(await dlg()));
await p.screenshot({ path: `${OUT}/confirm-delete.png` });
await click('Cancel'); log('Cancel: closed / blocks:', !(await open()) + ' / ' + (await names()));
await p.click('#btn-delete'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
log('Esc: closed / blocks:', !(await open()) + ' / ' + (await names()));
await p.click('#btn-delete'); await p.mouse.click(10, 10); await p.waitForTimeout(100);
log('backdrop: closed / blocks:', !(await open()) + ' / ' + (await names()));
await p.click('#btn-delete'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
log('Enter (on the focused Cancel): blocks:', await names());
await p.click('#btn-delete'); await click('Delete'); await p.waitForTimeout(200);
log('Delete: blocks / undo offered:', (await names()) + ' / ' + (await p.textContent('#undo-text')));
await p.click('#btn-undo');

// a row: empty goes at once, filled asks
await p.click('.block-item:has-text("Alpha")');
await p.click('[data-add="skills"]');
await p.click('#skills .list-row:last-child .icon[aria-label="Remove"]'); await p.waitForTimeout(100);
log('empty skill row removed without asking:', !(await open()) && (await p.locator('#skills .list-row').count()) === 0);
await p.click('#btn-add-power'); await p.fill('#powers .power-row:last-child .power-name', 'Flight');
await p.click('#powers .power-row:last-child .power-remove'); await p.waitForTimeout(100);
log('filled power: dialog title:', (await dlg()).title);
await click('Cancel'); log('Cancel keeps it:', await p.locator('#powers .power-row').count());
await p.click('#powers .power-row:last-child .power-remove'); await click('Remove'); await p.waitForTimeout(100);
log('Remove removes it:', await p.locator('#powers .power-row').count());

// import over existing blocks: Replace, Merge or Cancel
const file = { name: 'party.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ version: 1, blocks: [{ id: 'x1', name: 'Gamma', pl: 8 }] })) };
await p.setInputFiles('#file-import', file); await p.waitForTimeout(200);
log('import: title / buttons / focus:', JSON.stringify(await dlg()));
await p.screenshot({ path: `${OUT}/confirm-import.png` });
await click('Cancel'); await p.waitForTimeout(150); log('Cancel: nothing imported:', await names());
await p.setInputFiles('#file-import', file); await click('Merge'); await p.waitForTimeout(200); log('Merge: blocks:', await names());
await p.setInputFiles('#file-import', file); await click('Replace'); await p.waitForTimeout(200); log('Replace: blocks:', await names());

// a bad file: a notice with OK
await p.setInputFiles('#file-import', { name: 'notes.json', mimeType: 'application/json', buffer: Buffer.from('this is not json') }); await p.waitForTimeout(200);
log('bad file: title / buttons:', JSON.stringify(await dlg()));
await click('OK');

// the portrait
const png = await p.screenshot({ clip: { x: 0, y: 0, width: 60, height: 60 } });
await p.click('.block-item'); await p.setInputFiles('#file-portrait', { name: 'r.png', mimeType: 'image/png', buffer: png }); await p.waitForTimeout(400);
await p.click('#btn-portrait-remove'); log('portrait remove asks:', (await dlg()).title); await click('Cancel');
log('Cancel keeps the portrait:', await p.isVisible('#portrait-img'));

// phone: the dialog is a small box, not full screen
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push('m: ' + e.message));
await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
await m.click('#btn-new'); await m.click('#type-dialog [data-type="block"]'); await m.fill('#f-name', 'Thug');
await m.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await m.click('#btn-delete'); await m.waitForTimeout(150);
log('phone: dialog size:', await m.evaluate(() => { const r = document.getElementById('ask-dialog').getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }));
await m.screenshot({ path: `${OUT}/confirm-phone.png` });

log('browser popups shown:', native);
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
