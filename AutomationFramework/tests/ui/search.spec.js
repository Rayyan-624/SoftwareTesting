import { test, expect } from '../../fixtures/testSetup.js';
import { registerUIHooks } from '../../fixtures/hooks.js';
import { logger } from '../../utilities/logger.js';
import { takeScreenshot } from '../../utilities/screenshot.js';
import data from '../../testdata/uiData.json';

registerUIHooks(test);

test.describe('Search Hotel', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(data.validUser.username, data.validUser.password);
  });

  test('TC_UI_04 Search hotel with valid filters', async ({ page, searchPage, selectPage }) => {
    await test.step('Fill search filters and click Search', async () => {
      logger.info(`Searching hotel in ${data.search.location}`);
      await searchPage.searchHotel(data.search);
    });

    await test.step('Verify Select Hotel page', async () => {
      await expect(page).toHaveURL(/SelectHotel.php/);
      await expect(page).toHaveTitle(data.titles.selectHotel);
      await expect(selectPage.firstHotel).toBeVisible();
      await expect(selectPage.continueButton).toBeEnabled();
      await takeScreenshot(page, 'Search results');
    });
  });

  test('TC_UI_05 Search hotel without selecting location', async ({ page, searchPage }) => {
    await test.step('Click Search without filters', async () => {
      await searchPage.clickSearch();
    });

    await test.step('Verify location error message', async () => {
      await expect(searchPage.locationError).toHaveText(data.messages.locationError);
      await expect(page).toHaveTitle(data.titles.search);
      await takeScreenshot(page, 'Location error');
    });
  });
});
