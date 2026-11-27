import { test, expect } from '../../fixtures/testSetup.js';
import { registerUIHooks } from '../../fixtures/hooks.js';
import { logger } from '../../utilities/logger.js';
import { takeScreenshot } from '../../utilities/screenshot.js';
import data from '../../testdata/uiData.json';

registerUIHooks(test);

test.describe('Booked Itinerary', () => {
  test('TC_UI_09 Cancel booking and accept confirmation popup', async ({ page, loginPage, searchPage, selectPage, bookPage, confirmPage, itineraryPage }) => {
    let orderNo;

    await test.step('Create a new booking', async () => {
      await loginPage.login(data.validUser.username, data.validUser.password);
      await searchPage.searchHotel(data.search);
      await selectPage.selectFirstHotel();
      await bookPage.bookHotel(data.booking);
      orderNo = await confirmPage.getOrderNumber();
      logger.info(`Order number to cancel: ${orderNo}`);
    });

    await test.step('Open My Itinerary and verify booking is listed', async () => {
      await confirmPage.openItinerary();
      await expect(itineraryPage.bookedOrder(orderNo)).toBeVisible();
    });

    await test.step('Cancel booking and accept the popup', async () => {
      const popupMessage = await itineraryPage.cancelBooking(orderNo);
      logger.info(`Popup accepted: ${popupMessage}`);
      expect(popupMessage).toContain(`${data.messages.cancelConfirm} ${orderNo}`);
    });

    await test.step('Verify booking is cancelled', async () => {
      await expect(itineraryPage.resultMsg).toHaveText(data.messages.bookingCancelled);
      await expect(itineraryPage.bookedOrder(orderNo)).toHaveCount(0);
      await takeScreenshot(page, 'Booking cancelled');
    });
  });
});
