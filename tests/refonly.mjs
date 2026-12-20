// The Reference button shows even when no block is selected.
import { chromium } from 'playwright';
const URL = 'http://localhost:8765/';
const browser = await chromium.launch();
const errors = [];
const fail = (m) => { errors.push(m); console.log('FAIL', m); };
for (const [label, vp] of [['phone', { width: 390, height: 800 }], ['desktop', { width: 1280, height: 800 }]]) {
    const page = await browser.newPage({ viewport: vp, hasTouch: label === 'phone' });
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL);
    const shown = () => page.evaluate(() => [...document.querySelectorAll('#float-bar .btn')]
        .filter((b) => b.offsetParent).map((b) => b.id));
    let ids = await shown();
    console.log(label, 'empty app:', ids.join(', '));
    if (ids.join() !== 'btn-checks') fail(label + ' empty: ' + ids);
    await page.screenshot({ path: `shots/refonly-${label}.png` });
    await page.click('#btn-checks');
    if (!(await page.locator('#ref-dialog').first().isVisible())) fail(label + ' reference did not open');
    await page.keyboard.press('Escape');
    // Make a few blocks, go back to the list, check the bar again.
    for (let i = 0; i < 12; i++) {
        await page.click('#btn-new'); await page.click('#type-dialog [data-type="block"]');
        ids = await shown();
        if (i === 0) { console.log(label, 'block open:', ids.join(', ')); if (ids.length < 3) fail(label + ' editing: ' + ids); }
        if (label === 'phone') await page.click('#btn-back');
    }
    if (label === 'phone') {
        ids = await shown();
        if (ids.join() !== 'btn-checks') fail(label + ' back on list: ' + ids);
        // Scroll to the bottom: the last card must clear the Reference button,
        // and a tap on a card beside the bar must still select it.
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const last = await page.locator('.block-item').last().boundingBox();
        const btn = await page.locator('#btn-checks').boundingBox();
        console.log(label, 'last card bottom', Math.round(last.y + last.height), 'button top', Math.round(btn.y));
        if (last.y + last.height > btn.y) fail('last card under the button');
        const bar = await page.locator('#float-bar').boundingBox();
        const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('#float-bar') ? 'bar' : 'through', [bar.x + 30, bar.y + bar.height / 2]);
        if (hit !== 'through') fail('empty bar area catches taps');
    }
    await page.close();
}
await browser.close();
console.log('errors:', errors.length ? errors.join('; ') : 'none');
process.exit(errors.length ? 1 : 0);
