
import { BasePage } from "./basePage.js";

export class GaragePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await super.open("/panel/garage");
  }
}
