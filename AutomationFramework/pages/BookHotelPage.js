import BasePage from './BasePage.js';

class BookHotelPage extends BasePage {
  constructor(page) {
    super(page);
    this.hotelName = page.locator('#hotel_name_dis');
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.address = page.locator('#address');
    this.ccNum = page.locator('#cc_num');
    this.ccType = page.locator('#cc_type');
    this.expMonth = page.locator('#cc_exp_month');
    this.expYear = page.locator('#cc_exp_year');
    this.cvv = page.locator('#cc_cvv');
    this.bookNowButton = page.locator('#book_now');
    this.firstNameError = page.locator('#first_name_span');
    this.ccNumError = page.locator('#cc_num_span');
  }

  async bookHotel(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.address.fill(data.address);
    await this.ccNum.fill(data.ccNum);
    await this.ccType.selectOption(data.ccType);
    await this.expMonth.selectOption(data.expMonth);
    await this.expYear.selectOption(data.expYear);
    await this.cvv.fill(data.cvv);
    await this.bookNowButton.click();
  }
}

export default BookHotelPage;
