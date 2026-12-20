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
const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
await p.goto(`${BASE}/index.html`);
await p.evaluate(() => document.fonts.ready);
await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]');

// the data
const counts = await p.evaluate(() => { const S = window.SAMPLES; return { withLists: S.powers.filter((x) => x.extras || x.flaws).length, generalExtras: S.modifiers.extras.length, generalFlaws: S.modifiers.flaws.length, affliction: S.powers.find((x) => x.name === 'Affliction').flaws.map((f) => f.name + ' [' + f.cost + ']').join(', ') }; });
log('powers with their own lists:', counts.withLists);
log('general extras / flaws:', counts.generalExtras + ' / ' + counts.generalFlaws);
log('Affliction flaws:', counts.affliction);

// the Reference: Modifiers tab, and an effect's own tables
await p.click('#btn-checks');
log('tabs include Modifiers:', await p.evaluate(() => [...document.querySelectorAll('#ref-nav .tab')].map((t) => t.textContent).includes('Modifiers')));
await p.click('#ref-nav .tab:has-text("Modifiers")');
log('Modifiers entries:', await p.evaluate(() => [...document.querySelectorAll('#ref-body .ref-entry h4')].map((h) => h.textContent).join(', ')));
log('Extras table: rows / first:', await p.evaluate(() => { const t = document.querySelector('#ref-entry-extras table.wide'); return t.querySelectorAll('tbody tr').length + ' / ' + [...t.querySelector('tbody tr').children].map((c) => c.textContent.slice(0, 40)).join(' | '); }));
await p.evaluate(() => document.getElementById('ref-body').scrollTop = 0);
await p.screenshot({ path: `${OUT}/modifiers-tab.png` });
await p.click('#ref-nav .tab:has-text("Modifiers")');   // back to all
await p.click('#ref-nav .tab:has-text("Powers")');
await p.fill('#ref-search', 'teleport');
log('Teleport entry tables:', await p.evaluate(() => [...document.querySelectorAll('#ref-entry-teleport h5')].map((h) => h.textContent + ' (' + h.nextElementSibling.querySelectorAll('tbody tr').length + ')').join(', ')));
log('Teleport first extra row:', await p.evaluate(() => [...document.querySelector('#ref-entry-teleport table.wide tbody tr').children].map((c) => c.textContent.slice(0, 50)).join(' | ')));
await p.screenshot({ path: `${OUT}/modifiers-teleport.png` });
await p.fill('#ref-search', 'movement');
log('Movement entry tables:', await p.evaluate(() => [...document.querySelectorAll('#ref-entry-movement h5')].map((h) => h.textContent + ' (' + h.nextElementSibling.querySelectorAll('tbody tr').length + ')').join(', ')));
log('Movement option rows:', await p.evaluate(() => [...document.querySelectorAll('#ref-entry-movement table.wide tbody tr')].slice(0, 3).map((r) => r.children[0].textContent + ' [' + r.children[1].textContent + ']').join(', ')));
await p.evaluate(() => document.getElementById('ref-entry-movement').scrollIntoView({ block: 'start' }));
await p.screenshot({ path: `${OUT}/options-movement.png` });
await p.fill('#ref-search', 'transform');
log('Transform options head / rows:', await p.evaluate(() => { const t = document.querySelector('#ref-entry-transform table.wide'); return [...t.querySelectorAll('th')].map((h) => h.textContent).join('|') + ' / ' + t.querySelectorAll('tbody tr').length; }));
await p.evaluate(() => document.getElementById('ref-entry-transform').scrollIntoView({ block: 'start' }));
await p.screenshot({ path: `${OUT}/options-transform.png` });
await p.fill('#ref-search', 'affliction');
log('Affliction tables:', await p.evaluate(() => [...document.querySelectorAll('#ref-entry-affliction h5')].map((h) => h.textContent + ' (' + [...h.nextElementSibling.querySelectorAll('tbody tr')].map((r) => r.children[0].textContent).join(', ') + ')').join(' | ')));
await p.fill('#ref-search', 'change velocity');
log('search finds a modifier by name:', await p.evaluate(() => [...document.querySelectorAll('#ref-body .ref-entry h4')].map((h) => h.textContent).join(', ')));
await p.fill('#ref-search', '');

// phone: the tables scroll sideways inside their box, the page does not
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push('m: ' + e.message));
await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
await m.click('#btn-new'); await m.click('#type-dialog [data-type="block"]'); await m.click('#btn-checks');
await m.click('#ref-nav .tab:has-text("Powers")');   // the tabs are out when the popup opens await m.fill('#ref-search', 'wall-crawling'); await m.waitForTimeout(200);
log('phone: dialog no wider than the screen:', await m.evaluate(() => document.getElementById('ref-dialog').scrollWidth <= window.innerWidth + 1));
await m.screenshot({ path: `${OUT}/modifiers-phone.png` });

console.log('errors:', errors.length ? errors : 'none');
await browser.close();
