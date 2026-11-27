import BasePage from './BasePage.js';
import { waitForUrl, waitForValue } from '../utilities/waits.js';

class ConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
    this.orderNo = page.locator('#order_no');
    this.itineraryButton = page.locator('#my_itinerary');
  }

  async getOrderNumber() {
    await waitForUrl(this.page, /BookingConfirm.php/);
    await waitForValue(this.orderNo);
    return this.orderNo.inputValue();
  }

  async openItinerary() {
    await this.itineraryButton.click();
    await waitForUrl(this.page, /BookedItinerary.php/);
    await this.waitForFullLoad();
  }
}

export default ConfirmationPage;
