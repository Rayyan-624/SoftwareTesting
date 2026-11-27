import BasePage from './BasePage.js';

class SearchHotelPage extends BasePage {
  constructor(page) {
    super(page);
    this.welcomeMsg = page.locator('.welcome_menu');
    this.usernameShow = page.locator('#username_show');
    this.location = page.locator('#location');
    this.hotels = page.locator('#hotels');
    this.roomType = page.locator('#room_type');
    this.roomNos = page.locator('#room_nos');
    this.checkIn = page.locator('#datepick_in');
    this.checkOut = page.locator('#datepick_out');
    this.adults = page.locator('#adult_room');
    this.searchButton = page.locator('#Submit');
    this.locationError = page.locator('#location_span');
  }

  async searchHotel(data) {
    await this.location.selectOption(data.location);
    await this.hotels.selectOption(data.hotel);
    await this.roomType.selectOption(data.roomType);
    await this.roomNos.selectOption(data.rooms);
    await this.checkIn.fill(data.checkIn);
    await this.checkOut.fill(data.checkOut);
    await this.adults.selectOption(data.adults);
    await this.searchButton.click();
  }

  async clickSearch() {
    await this.searchButton.click();
  }
}

export default SearchHotelPage;
