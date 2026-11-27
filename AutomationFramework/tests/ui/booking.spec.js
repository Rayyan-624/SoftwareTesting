import { test, expect } from '../../fixtures/testSetup.js';
import { registerUIHooks } from '../../fixtures/hooks.js';
import { logger } from '../../utilities/logger.js';
import { takeScreenshot } from '../../utilities/screenshot.js';
import data from '../../testdata/uiData.json';

registerUIHooks(test);

test.describe('Book Hotel', () => {
  test.beforeEach(async ({ page, loginPage, searchPage, selectPage }) => {
    await loginPage.login(data.validUser.username, data.validUser.password);
    await searchPage.searchHotel(data.search);
    await selectPage.selectFirstHotel();
    await expect(page).toHaveTitle(data.titles.bookHotel);
  });

  test('TC_UI_06 Book hotel and verify order number is generated', async ({ page, bookPage, confirmPage }) => {
    await test.step('Verify selected hotel on Book Hotel page', async () => {
      await expect(bookPage.hotelName).toHaveValue(data.search.hotel);
      await expect(bookPage.bookNowButton).toBeEnabled();
    });

    await test.step('Fill booking details and click Book Now', async () => {
      await bookPage.bookHotel(data.booking);
    });

    await test.step('Verify booking confirmation and order number', async () => {
      const orderNo = await confirmPage.getOrderNumber();
      logger.info(`Order number generated: ${orderNo}`);
      await expect(page).toHaveTitle(data.titles.confirmation);
      expect(orderNo).toMatch(/^[A-Z0-9]{10}$/);
      await expect(confirmPage.itineraryButton).toBeEnabled();
      await takeScreenshot(page, 'Booking confirmation');
    });
  });

  test('TC_UI_07 Book hotel with missing personal details', async ({ page, bookPage }) => {
    await test.step('Leave personal details empty and click Book Now', async () => {
      await bookPage.bookHotel({ ...data.booking, ...data.missingDetails });
    });

    await test.step('Verify first name error message', async () => {
      await expect(bookPage.firstNameError).toHaveText(data.messages.firstNameError);
      await expect(page).toHaveTitle(data.titles.bookHotel);
      await takeScreenshot(page, 'Missing details error');
    });
  });

  test('TC_UI_08 Book hotel with invalid credit card number', async ({ page, bookPage }) => {
    await test.step('Enter invalid credit card number and click Book Now', async () => {
      await bookPage.bookHotel({ ...data.booking, ...data.invalidCard });
    });

    await test.step('Verify credit card error message', async () => {
      await expect(bookPage.ccNumError).toHaveText(data.messages.ccNumError);
      await expect(page).toHaveTitle(data.titles.bookHotel);
      await takeScreenshot(page, 'Invalid card error');
    });
  });
});
