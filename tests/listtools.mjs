// The list's search box sits on its own row above the sort and kind drop-downs.
import { chromium } from 'playwright';
const URL = 'http://localhost:8765/';
const browser = await chromium.launch();
const errors = [];
for (const [label, vp] of [['phone', { width: 390, height: 800 }], ['desktop', { width: 1280, height: 800 }]]) {
    const page = await browser.newPage({ viewport: vp });
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL);
    const box = async (s) => page.locator(s).boundingBox();
    const tools = await box('.list-tools'), search = await box('#search'), sort = await box('#sort'), kind = await box('#kind');
    const ok = search.y + search.height <= sort.y && Math.abs(sort.y - kind.y) < 2
        && Math.abs(search.width - tools.width) < 2 && sort.x + sort.width <= kind.x;
    console.log(label, 'search', Math.round(search.width), 'of', Math.round(tools.width), 'sort', Math.round(sort.width), 'kind', Math.round(kind.width), ok ? 'ok' : 'FAIL');
    if (!ok) errors.push(label + ' layout');
    // No red spell-check underline in any search / filter box.
    const checked = await page.evaluate(() => ['#search', '#cond-search', '#ref-search', '#pick-search']
        .filter((s) => document.querySelector(s).spellcheck));
    if (checked.length) errors.push(label + ' spellcheck on: ' + checked.join(', '));
    await page.locator('#sidebar').screenshot({ path: `shots/listtools-${label}.png` });
    await page.close();
}
await browser.close();
console.log('errors:', errors.length ? errors.join('; ') : 'none');
process.exit(errors.length ? 1 : 0);
