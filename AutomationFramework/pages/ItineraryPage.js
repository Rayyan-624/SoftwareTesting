import BasePage from './BasePage.js';
import { waitForUrl } from '../utilities/waits.js';

class ItineraryPage extends BasePage {
  constructor(page) {
    super(page);
    this.resultMsg = page.locator('#search_result_error');
  }

  bookedOrder(orderNo) {
    return this.page.locator(`input[id^="order_id_"][value="${orderNo}"]`);
  }

  cancelButton(orderNo) {
    return this.page.locator(`input[value="Cancel ${orderNo}"]`);
  }

  async cancelBooking(orderNo) {
    const message = await this.acceptAlert(() => this.cancelButton(orderNo).click({ timeout: 180000 }));
    await waitForUrl(this.page, /cancel_order/);
    await this.waitForFullLoad();
    return message;
  }
}

export default ItineraryPage;
