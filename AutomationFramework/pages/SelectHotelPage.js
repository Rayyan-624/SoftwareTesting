import BasePage from './BasePage.js';

class SelectHotelPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstHotel = page.locator('#radiobutton_0');
    this.continueButton = page.locator('#continue');
  }

  async selectFirstHotel() {
    await this.firstHotel.check();
    await this.continueButton.click();
  }
}

export default SelectHotelPage;
