import { expect } from '@playwright/test';

export async function waitForVisible(locator, timeout = 30000) {
  await locator.waitFor({ state: 'visible', timeout });
}

export async function waitForPageLoad(page, state = 'load', timeout = 180000) {
  await page.waitForLoadState(state, { timeout });
}

export async function waitForUrl(page, url, timeout = 180000) {
  await page.waitForURL(url, { timeout, waitUntil: 'domcontentloaded' });
}

export async function waitForValue(locator, timeout = 60000) {
  await expect(locator).not.toHaveValue('', { timeout });
}
