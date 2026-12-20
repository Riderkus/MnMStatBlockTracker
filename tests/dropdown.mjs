// Custom dropdowns: opening a <select> shows the app's own menu (.dd-menu)
// instead of the browser's list; picking sets the select and fires "change".
import { chromium } from 'playwright';
const URL = 'http://localhost:8765/';
const browser = await chromium.launch();
const errors = [];
const check = (ok, msg) => { console.log(ok ? 'ok  ' : 'FAIL', msg); if (!ok) errors.push(msg); };
const menuOpen = (p) => p.locator('.dd-menu').count();

// --- Desktop: mouse and keyboard ---
const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
p.on('pageerror', (e) => errors.push(e.message));
await p.goto(URL);
await p.click('#sort');
check(await menuOpen(p) === 1, 'click opens the menu');
check(await p.locator('.dd-item').count() === await p.locator('#sort option').count(), 'one item per option');
check(await p.locator('.dd-item[aria-selected="true"]').innerText() === 'NAME' || (await p.locator('.dd-item[aria-selected="true"]').innerText()).toLowerCase() === 'name', 'current choice marked');
await p.click('.dd-item:has-text("Power level")');
check(await menuOpen(p) === 0, 'picking closes the menu');
check(await p.inputValue('#sort') === 'pl', 'sort set to pl');
check(await p.evaluate(() => localStorage.getItem('statblocks.sort')) === 'pl', 'change event reached the app (sort remembered)');
await p.click('#sort'); await p.mouse.click(700, 700);
check(await menuOpen(p) === 0, 'click outside closes');
// keyboard
await p.focus('#kind'); await p.keyboard.press('Enter');
check(await menuOpen(p) === 1, 'Enter opens');
await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter');
check(await p.inputValue('#kind') === 'block', 'arrows + Enter pick (kind = ' + await p.inputValue('#kind') + ')');
check(await p.evaluate(() => document.activeElement.id) === 'kind', 'focus back on the dropdown');
await p.keyboard.press(' '); await p.keyboard.press('Escape');
check(await menuOpen(p) === 0 && await p.inputValue('#kind') === 'block', 'Esc closes without changing');
await p.selectOption('#kind', '');
// a dropdown made by app.js (attack row)
await p.click('#btn-new'); await p.click('#type-dialog [data-type="block"]');
await p.click('[data-add="offense"]');
const kindSel = '#offense .list-row:last-child .cell:nth-of-type(3) select';
await p.click(kindSel); await p.click('.dd-menu .dd-item:has-text("Effect")');
check(await p.inputValue(kindSel) === 'effect', 'row dropdown picks');
check(await p.inputValue('#offense .list-row:last-child .cell:nth-of-type(5) select') === 'Fortitude', 'row change handler ran (resist → Fortitude)');
await p.close();

// --- Phone: finger ---
const m = await browser.newPage({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
m.on('pageerror', (e) => errors.push(e.message));
await m.goto(URL);
await m.click('#btn-new'); await m.click('#type-dialog [data-type="block"]');
await m.tap('#f-type');
check(await menuOpen(m) === 1, 'tap opens the menu');
const r = await m.locator('.dd-menu').boundingBox(), s = await m.locator('#f-type').boundingBox();
check(r.x >= 0 && r.x + r.width <= 390 && r.y >= s.y + s.height - 1, 'menu under the dropdown, on screen');
await m.screenshot({ path: 'shots/dropdown-phone.png' });
await m.tap('.dd-item:has-text("Minion")');
check(await m.inputValue('#f-type') === 'minion' && await menuOpen(m) === 0, 'tap picks Minion');
await m.tap('#f-type'); await m.tap('h2, .layout', { position: { x: 20, y: 700 } }).catch(() => {});
check(await menuOpen(m) === 0, 'tap outside closes');
await m.close();

// --- Dark theme look ---
const d = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark' });
await d.goto(URL); await d.click('#sort');
await d.screenshot({ path: 'shots/dropdown-dark.png', clip: { x: 0, y: 0, width: 500, height: 400 } });
await d.close();

await browser.close();
console.log('errors:', errors.length ? errors.join('; ') : 'none');
process.exit(errors.length ? 1 : 0);
