import { myTest, expect } from "./userGaragePage.js";

myTest("Verify user is on garage page", async ({ userGaragePage }) => {
  await expect(userGaragePage.page).toHaveURL(/\/panel\/garage/);
  await expect(
    userGaragePage.page.getByRole("heading", { name: "Garage" }),
  ).toBeVisible();
});
