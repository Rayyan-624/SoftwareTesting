import fs from 'fs';
import path from 'path';
import { test } from '@playwright/test';

const screenshotDir = path.join(process.cwd(), 'screenshots');

function fileName(testInfo, name) {
  const title = `${testInfo.title}-${name}`.replace(/[^a-zA-Z0-9_-]+/g, '_');
  return path.join(screenshotDir, `${title}.png`);
}

export async function takeScreenshot(page, name) {
  const testInfo = test.info();
  fs.mkdirSync(screenshotDir, { recursive: true });
  const body = await page.screenshot({ path: fileName(testInfo, name) });
  await testInfo.attach(name, { body, contentType: 'image/png' });
}

export async function attachScreenshotAfterEach(page, testInfo) {
  fs.mkdirSync(screenshotDir, { recursive: true });

  await testInfo.attach('Final Screenshot', {
    body: await page.screenshot({ path: fileName(testInfo, 'final') }),
    contentType: 'image/png',
  });

  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('Failure Screenshot', {
      body: await page.screenshot({ path: fileName(testInfo, 'failure') }),
      contentType: 'image/png',
    });
  }
}
