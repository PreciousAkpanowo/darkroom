import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });

const clip = { x: 950, y: 100, width: 490, height: 400 };
const screenshotDir =
  "C:\\Users\\PRECIO~1\\AppData\\Local\\Temp\\claude\\c--Users-Precious-AK-Documents-Darkroom\\3fc15566-90e0-4927-82c2-73c73202c812\\scratchpad\\";

await page.setViewportSize({ width: 1440, height: 900 });

// Baseline (default values)
await page.screenshot({ path: screenshotDir + "render-1-default.png", clip });

// Drag Grain to max (coarse) and Bloom to min (cool)
const grain = page.locator("#studio input[aria-label='Grain control']");
let box = await grain.boundingBox();
await page.mouse.move(box.x + box.width * 0.1, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.98, box.y + box.height / 2);
await page.mouse.up();

const bloom = page.locator("#studio input[aria-label='Bloom control']");
box = await bloom.boundingBox();
await page.mouse.move(box.x + box.width * 0.9, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.02, box.y + box.height / 2);
await page.mouse.up();

await page.screenshot({ path: screenshotDir + "render-2-coarse-cool.png", clip });

// Reseed - should change blob layout while keeping grain/bloom settings
await page.click("#studio button[aria-label='Reseed']");
await page.waitForTimeout(100);
await page.screenshot({ path: screenshotDir + "render-3-after-reseed.png", clip });

await browser.close();
