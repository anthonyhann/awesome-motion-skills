import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'assets', 'src');
const out = path.join(root, 'assets');
const frames = path.join(out, 'frames');

await mkdir(frames, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });

async function shot(file, width, height, output, query = '', setup) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(src, file)).href + query, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (setup) await setup(page);
  await page.waitForTimeout(180);
  await page.screenshot({ path: output });
  await page.close();
}

await shot('hero.html', 1600, 900, path.join(out, 'hero.png'));
await shot('hero.html', 1600, 900, path.join(out, 'hero-light.png'), '?theme=light');
await shot('stacks.html', 1600, 900, path.join(out, 'stacks.png'));

const page = await browser.newPage({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(src, 'workflow.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);

const total = 48;
for (let i = 0; i < total; i++) {
  const t = i / (total - 1);
  await page.evaluate((progress) => window.setProgress(progress), t);
  await page.waitForTimeout(24);
  await page.screenshot({
    path: path.join(frames, `workflow-${String(i).padStart(3, '0')}.png`),
  });
}

await page.close();
await browser.close();
console.log(`rendered hero.png, stacks.png, and ${total} workflow frames`);
