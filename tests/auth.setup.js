import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../POM/loginPage.js";
import { RegistrationPage } from "../POM/registrationPage.js";
import { faker } from "@faker-js/faker";
import { mkdir } from "node:fs/promises";

import path from "path";

const authFile = path.resolve("playwright/.auth/user.json");

setup("Authenticate user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.openLoginModal();

  //await loginPage.login(process.env.USER_EMAIL, process.env.USER_PASSWORD);

  const username = faker.person.firstName();
  const lastname = faker.person.lastName();
  const email = `aqa-${faker.internet.email()}`;
  const password = "Mypassword1234";
  const registrationPage = new RegistrationPage(page);

  await page.getByRole("button", { name: "Registration" }).click();
  await registrationPage.registerUser(
    username,
    lastname,
    email,
    password,
    password,
  );

  await expect(page).toHaveURL(/\/panel\/garage/);
  await mkdir(path.dirname(authFile), { recursive: true });

  await page.context().storageState({
    path: authFile,
  });
});
