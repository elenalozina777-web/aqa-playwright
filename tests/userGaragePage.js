import { test as base, expect } from "@playwright/test";
import { GaragePage } from "../POM/garagePage.js";

export const myTest = base.extend({
  userGaragePage: async ({ page }, use) => {
    const garagePage = new GaragePage(page);

    await garagePage.open();

    await use(garagePage);
  },
});

export { expect };
