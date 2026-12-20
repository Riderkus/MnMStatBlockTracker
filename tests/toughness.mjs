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
await p.goto(`${BASE}/index.html`);
await p.evaluate(() => document.fonts.ready);
const tough = () => p.evaluate(() => document.querySelector('[data-key="Toughness"]').value + ' [' + document.querySelector('[data-split="Toughness"]').textContent + ']');
const split = (d) => p.evaluate((d) => document.querySelector(`[data-split="${d}"]`).textContent, d);
const stored = async (k) => { await p.waitForTimeout(450); return p.evaluate((k) => { const b = JSON.parse(localStorage.getItem('statblocks.v1')).blocks[0]; return k === 'Toughness' ? b.defenses.Toughness : b[k]; }, k); };
const ensure = async (v) => { const label = await p.textContent('#btn-play'); if ((v === 'play') === (label === 'Play')) await p.click('#btn-play'); };

await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.fill('#f-name', 'Rook');
log('Toughness box read-only:', await p.evaluate(() => document.querySelector('[data-key="Toughness"]').readOnly));
await p.fill('[data-key="STA"]', '3');
log('STA 3:', await tough());
await p.fill('[data-key="AGL"]', '5'); await p.fill('[data-key="Dodge"]', '9');
log('Dodge split (AGL 5, bought 4):', await split('Dodge'));
await p.fill('[data-key="Parry"]', '2'); await p.fill('[data-key="FGT"]', '4');
log('Parry below its base shows a minus:', await split('Parry'));

// Protection from the Powers list, by rank or by the number in the name
await p.click('#btn-add-power'); await p.fill('#powers .power-row:last-child .power-name', 'Protection'); await p.fill('#powers .power-row:last-child .power-rank input', '5');
log('+ Protection rank 5:', await tough());
await p.click('#btn-add-power'); await p.fill('#powers .power-row:last-child .power-name', 'Protection 2');
log('+ "Protection 2" with no rank typed:', await tough());
// Defensive Roll from the Advantages list
await p.click('[data-add="advantages"]'); await p.fill('#advantages .list-row:last-child input.fit', 'Defensive Roll'); await p.fill('#advantages .list-row:last-child input[type="number"]', '2');
log('+ Defensive Roll 2:', await tough());
// the other field, signed like Initiative
await p.fill('#f-toughness-other', '1');
log('other +1:', await tough());
log('stored Toughness / other:', (await stored('Toughness')) + ' / ' + (await stored('toughnessOther')));
// power points: Toughness not charged, Dodge is
log('PP defenses (Dodge 4 over AGL only):', await p.textContent('#pp-defenses'));
await p.evaluate(() => document.getElementById('defenses').scrollIntoView({ block: 'center' })); await p.waitForTimeout(100);
const r = await p.locator('fieldset:has(#defenses)').boundingBox();
await p.screenshot({ path: `${OUT}/toughness-editor.png`, clip: { x: r.x - 4, y: r.y - 4, width: r.width + 8, height: r.height + 8 } });

// removing the Protection power drops it again
await p.click('#powers .power-row:nth-child(2) .power-remove'); await p.click('#ask-buttons .btn:text-is("Remove")');   // a filled row asks first
log('removed "Protection 2":', await tough());

// play view: Defensive Roll lost while Vulnerable; bruises still count
await ensure('play');
const playTough = () => p.evaluate(() => { const b = [...document.querySelectorAll('#play-defenses .play-stat')].find((s) => s.querySelector('.lbl').textContent === 'Toughness'); return b.querySelector('.val').textContent + (b.querySelector('.sub') ? ' [' + b.querySelector('.sub').textContent + ']' : ''); });
log('play Toughness:', await playTough());
await p.click('#play-conds .btn:has-text("+ Condition")'); await p.fill('#cond-search', 'vulnerable'); await p.click('#cond-body .pick-item:has(.pick-name:text-is("Vulnerable"))');
log('Vulnerable: no Defensive Roll:', await playTough());
await p.click('.counter:has-text("Bruises") .btn:nth-of-type(2)');
log('and a bruise:', await playTough());
await ensure('edit');

// an old save: typed Toughness 12 with STA 3 and Protection 5 -> other 4, box still 12
const old = { version: 1, blocks: [{ id: 'o', name: 'Old', pl: 10, abilities: { STA: 3 }, defenses: { Toughness: 12, Dodge: 8 }, powers: [{ name: 'Protection', rank: 5, cost: 5 }] }] };
await p.waitForTimeout(500);   // let the last edit's save land first (leaving the page flushes a pending one over ours)
await p.evaluate((d) => localStorage.setItem('statblocks.v1', JSON.stringify(d)), old);
await p.reload(); await p.click('.block-item');
log('old save: box / other / split:', (await p.inputValue('[data-key="Toughness"]')) + ' / ' + (await p.inputValue('#f-toughness-other')) + ' / ' + (await split('Toughness')));
log('old save: stored other:', await stored('toughnessOther'));

// phone layout: the split lines fit the 3-column grid
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push('m: ' + e.message));
await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
await m.evaluate((d) => localStorage.setItem('statblocks.v1', JSON.stringify(d)), old); await m.reload(); await m.click('.block-item');
await m.evaluate(() => document.getElementById('defenses').scrollIntoView({ block: 'center' })); await m.waitForTimeout(100);
const r2 = await m.locator('fieldset:has(#defenses)').boundingBox();
await m.screenshot({ path: `${OUT}/toughness-phone.png`, clip: { x: 0, y: r2.y - 4, width: 390, height: r2.height + 8 } });
log('phone no overflow:', await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

console.log('errors:', errors.length ? errors : 'none');
await browser.close();
