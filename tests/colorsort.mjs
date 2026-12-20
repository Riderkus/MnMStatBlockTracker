// Sorting the list by colour: palette order, uncoloured last, A-Z within a colour.
import { chromium } from 'playwright';
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
await p.goto('http://localhost:8765/');
const now = Date.now();
const mk = (name, color) => ({ name, color, type: 'block', id: name, updated: now });
await p.evaluate((blocks) => localStorage.setItem('statblocks.v1', JSON.stringify({ blocks })),
    [mk('Zed', ''), mk('Bolt', 'blue'), mk('Ash', 'red'), mk('Cinder', 'red'), mk('Amy', ''), mk('Moss', 'green')]);
await p.reload();
await p.click('#sort'); await p.click('.dd-item:has-text("Colour")');
const names = await p.locator('.block-item .name, .block-item h3, .block-item strong').first().count()
    ? await p.$$eval('.block-item', (els) => els.map((e) => e.querySelector('.name')?.textContent.trim() || e.textContent.trim().split('\n')[0]))
    : [];
console.log('order:', names.join(', '));
const want = 'Ash,Cinder,Moss,Bolt,Amy,Zed';
if (names.join(',') !== want) errors.push('order ' + names.join(',') + ' != ' + want);
await p.reload();
if (await p.inputValue('#sort') !== 'color') errors.push('choice not remembered');
await browser.close();
console.log('errors:', errors.length ? errors.join('; ') : 'none');
process.exit(errors.length ? 1 : 0);
