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
await p.goto(`${BASE}/index.html`); await p.evaluate(() => document.fonts.ready);
const ensure = async (v) => { const label = await p.textContent('#btn-play'); if ((v === 'play') === (label === 'Play')) await p.click('#btn-play'); };
const stored = async () => { await p.waitForTimeout(450); return p.evaluate(() => JSON.parse(localStorage.getItem('statblocks.v1')).blocks[0].notes); };

await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.fill('#f-name', 'Rook');
await p.fill('textarea[name="notes"]', 'Owes the Pelican a favour.');
await ensure('play'); await p.click('#play-tabs .tab:has-text("Notes")');
log('play notes: a text box with the editor text:', JSON.stringify(await p.inputValue('#play-body textarea')));
const h1 = await p.evaluate(() => document.querySelector('#play-body textarea').getBoundingClientRect().height);
await p.click('#play-body textarea'); await p.keyboard.press('End');
await p.keyboard.type('\nRound 3: took the bridge.\nRound 4: hostage freed.\nRound 5: Pelican escapes.');
const h2 = await p.evaluate(() => document.querySelector('#play-body textarea').getBoundingClientRect().height);
log('box grows with the text:', `${Math.round(h1)} -> ${Math.round(h2)}px`);
log('stored:', JSON.stringify(await stored()));
// a bruise redraws the play view: the notes stay
await p.click('.counter:has-text("Bruises") .btn:nth-of-type(2)');
log('after a bruise click, notes kept:', (await p.inputValue('#play-body textarea')).endsWith('Pelican escapes.'));
await p.screenshot({ path: `${OUT}/playnotes.png`, clip: { x: 370, y: 300, width: 860, height: 360 } });
await ensure('edit');
log('editor box shows the play-view text:', (await p.inputValue('textarea[name="notes"]')).endsWith('Pelican escapes.'));
await p.reload(); await p.click('.block-item');
await ensure('play'); await p.click('#play-tabs .tab:has-text("Notes")');
log('after reload:', (await p.inputValue('#play-body textarea')).split('\n').length + ' lines');

// a minion: the tab is Traits & notes
await p.click('#btn-new'); await p.click('#type-dialog [data-type="minion"]'); await p.fill('#f-name', 'Thug');
await ensure('play'); await p.click('#play-tabs .tab:has-text("Traits")');
log('minion: label / placeholder:', (await p.getAttribute('#play-body textarea', 'aria-label')) + ' / ' + (await p.getAttribute('#play-body textarea', 'placeholder')));

// phone: a sideways drag inside the box does not change the tab
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push('m: ' + e.message));
await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
await m.click('#btn-new'); await m.click('#type-dialog [data-type="block"]'); await m.fill('#f-name', 'Rook'); await m.fill('textarea[name="notes"]', 'Some notes to drag across.');
await m.click('#btn-play'); await m.waitForTimeout(200);
await m.evaluate(() => document.getElementById('play-tabs').scrollIntoView({ block: 'center' })); await m.waitForTimeout(200);
await m.click('#play-tabs .tab:has-text("Notes")'); await m.waitForTimeout(500);
const active = () => m.evaluate(() => document.querySelector('#play-tabs .tab[aria-pressed="true"]').textContent);
const box = await m.locator('#play-body textarea').boundingBox();
const cdp = await m.context().newCDPSession(m);
const x0 = box.x + box.width / 2 + 60, y0 = box.y + 20;
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] });
for (let i = 1; i <= 6; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 - 20 * i, y: y0 }] });
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await m.waitForTimeout(500);
log('phone: drag inside the box keeps the tab:', await active());
await m.screenshot({ path: `${OUT}/playnotes-phone.png`, clip: { x: 0, y: Math.max(0, box.y - 120), width: 390, height: 300 } });

console.log('errors:', errors.length ? errors : 'none');
await browser.close();
