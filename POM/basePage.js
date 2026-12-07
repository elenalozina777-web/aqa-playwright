export class BasePage {
  constructor(page, url) {
    this.page = page;
    this.url = url;
  }

  async open(url = "/") {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
  }
}
