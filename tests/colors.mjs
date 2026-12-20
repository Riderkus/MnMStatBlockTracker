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

// WCAG contrast of two "rgb(r, g, b)" colours.
const lum = (rgb) => { const [r, g, b] = rgb.match(/\d+/g).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: scheme });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(`${BASE}/index.html`); await p.evaluate(() => document.fonts.ready);
    const keys = ['red', 'amber', 'green', 'teal', 'blue', 'violet', 'pink', 'slate'];
    // every colour as name text on the list card: readable?
    const rows = [];
    for (const k of keys) {
        await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.fill('#f-name', k[0].toUpperCase() + k.slice(1) + ' hero');
        await p.click('#btn-color'); await p.click(`#color-grid .swatch[aria-label="${k[0].toUpperCase() + k.slice(1)}"]`);
    }
    await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]'); await p.fill('#f-name', 'Zed plain');   // one without a colour
    await p.waitForTimeout(450);
    for (const k of keys) {
        const c = await p.evaluate((n) => { const item = [...document.querySelectorAll('.block-item')].find((i) => i.querySelector('.name').textContent.toLowerCase().startsWith(n)); const cs = getComputedStyle(item); return { text: getComputedStyle(item.querySelector('.name')).color, bg: cs.backgroundColor, stripe: cs.boxShadow }; }, k);
        rows.push(`${k} ${contrast(c.text, c.bg).toFixed(1)}`);
        if (contrast(c.text, c.bg) < 4.5) errors.push(`${scheme} ${k}: name contrast ${contrast(c.text, c.bg).toFixed(2)} is below 4.5`);
        if (!/inset/.test(c.stripe)) errors.push(`${scheme} ${k}: no stripe`);
    }
    log(`${scheme}: name contrast on the card:`, rows.join(', '));
    log(`${scheme}: uncoloured card has no stripe:`, await p.evaluate(() => { const i = [...document.querySelectorAll('.block-item')].find((x) => x.textContent.includes('Zed plain')); return !i.classList.contains('has-color'); }));
    await p.screenshot({ path: `${OUT}/colors-${scheme}.png`, clip: { x: 0, y: 60, width: 420, height: 720 } });
    if (scheme === 'light') {
        // stored, survives a reload, shows in the play view, None clears
        await p.click('.block-item:has-text("Teal hero")');
        log('stored colour:', await p.evaluate(() => JSON.parse(localStorage.getItem('statblocks.v1')).blocks.find((b) => b.name === 'Teal hero').color));
        await p.reload(); await p.click('.block-item:has-text("Teal hero")');
        log('after reload: button shows the colour:', await p.evaluate(() => !document.getElementById('btn-color').classList.contains('none')));
        await p.click('#btn-color'); await p.waitForTimeout(150);
        log('dialog marks the current colour:', await p.evaluate(() => document.querySelector('#color-grid .swatch[aria-pressed="true"]').getAttribute('aria-label')));
        await p.screenshot({ path: `${OUT}/colors-dialog.png` });
        await p.click('#color-close');
        await p.click('#btn-play');
        log('play view name colour = card colour:', await p.evaluate(() => { const card = [...document.querySelectorAll('.block-item')].find((i) => i.textContent.includes('Teal hero')); return getComputedStyle(document.getElementById('play-name')).color === getComputedStyle(card.querySelector('.name')).color; }));
        log('play view panel has the stripe:', await p.evaluate(() => /inset/.test(getComputedStyle(document.getElementById('play')).boxShadow)));
        await p.screenshot({ path: `${OUT}/colors-play.png`, clip: { x: 0, y: 60, width: 1280, height: 420 } });
        await p.click('#btn-play');
        await p.click('#btn-color'); await p.click('#color-none'); await p.waitForTimeout(450);
        await p.click('#btn-play');
        log('None: play panel stripe gone too:', await p.evaluate(() => !document.getElementById('play').classList.contains('has-color')));
        await p.click('#btn-play');
        log('None: stored / card stripe gone:', JSON.stringify(await p.evaluate(() => JSON.parse(localStorage.getItem('statblocks.v1')).blocks.find((b) => b.name === 'Teal hero').color)) + ' / ' + (await p.evaluate(() => !document.querySelector('.block-item.active').classList.contains('has-color'))));
        // an old save without the field, and a bad value
        await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('statblocks.v1')); s.blocks.push({ id: 'old', name: 'Old save', pl: 8 }, { id: 'bad', name: 'Bad colour', pl: 8, color: 'chartreuse' }); localStorage.setItem('statblocks.v1', JSON.stringify(s)); });
        await p.reload(); await p.waitForSelector('.block-item');
        log('old save / unknown colour load without one:', await p.evaluate(() => ['Old save', 'Bad colour'].map((n) => [...document.querySelectorAll('.block-item')].find((i) => i.textContent.includes(n)).classList.contains('has-color')).join(' / ')));
    }
    await ctx.close();
}
// phone: the head row still fits
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push('m: ' + e.message));
await m.goto(`${BASE}/index.html`); await m.evaluate(() => document.fonts.ready);
await m.click('#btn-new'); await m.click('#type-dialog [data-type="sheet"]'); await m.fill('#f-name', 'The Rook');
await m.click('#btn-color'); await m.click('#color-grid .swatch[aria-label="Violet"]');
log('phone: no sideways scroll:', await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
await m.click('#btn-play'); await m.waitForTimeout(200);
await m.screenshot({ path: `${OUT}/colors-phone-play.png`, clip: { x: 0, y: 100, width: 390, height: 420 } });
log('phone play: no sideways scroll:', await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
