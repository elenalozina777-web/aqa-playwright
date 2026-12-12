import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

test.describe("API tests", () => {
  let token;
  test.beforeEach("Auth test", async ({ request }) => {
    const response = await request.post(
      "https://qauto.forstudy.space/api/auth/signup",
      {
        data: {
          name: faker.person.firstName(),
          lastName: faker.person.lastName(),
          email: faker.internet.email(),
          password: "Qwerty123!",
          repeatPassword: "Qwerty123!",
        },
      },
    );
   
    expect(response.status()).toBe(201);
    token = response.headers()["set-cookie"].split(";")[0];
  });

  test("User profile", async ({ request }) => {
    const response = await request.get(
      "https://qauto.forstudy.space/api/users/profile",
      {
        headers: {
          cookie: token,
        },
      },
    );
    const body = await response.json();

    expect(response.status()).toBe(200);

    expect(body.status).toBe("ok");
  });

  test("response interseptions", async ({ page }) => {
    await page.context().addCookies([
      {
        name: "sid",
        value: token.split("=")[1],
        path: "/",
        domain: ".forstudy.space",
      },
    ]);

    await page.route("**/api/users/profile", async (route) => {
      const response = await route.fetch();
      const body = await response.json();
      body.data.name = "Ukraine";
      await route.fulfill({
        status: response.status(),
        contentType: "application/json",
        body: JSON.stringify(body),
      });
    });

    await page.goto("https://qauto.forstudy.space/panel/garage");
    await page.locator("#userNavDropdown").click();
    await page.locator(".dropdown-item").getByText("Profile").click();
    await expect(page.getByText("Ukraine")).toBeVisible();
  });

  test("Create newcar", async ({ request }) => {
    const response = await request.post(
      "https://qauto.forstudy.space/api/cars",
      {
        headers: {
          cookie: token,
        },
        data: {
          carBrandId: 1,
          carModelId: 1,
          mileage: 122,
        },
      },
    );

    const body = await response.json();
    expect(response.status()).toBe(201);
    expect(body.status).toBe("ok");
    expect(body.data.id).toBeTruthy();
    expect(body.data.carBrandId).toBe(1);
    expect(body.data.carModelId).toBe(1);
    expect(body.data.mileage).toBe(122);
    expect(body.data.brand).toBe("Audi");
    expect(body.data.model).toBe("TT");
  });

  test("Create car without authentication", async ({ request }) => {
    const response = await request.post(
      "https://qauto.forstudy.space/api/cars",
      {
        headers: {
          cookie: "",
        },
        data: {
          carBrandId: 1,
          carModelId: 1,
          mileage: 122,
        },
      },
    );
    expect(response.status()).toBe(401);
  });

  test("Create car without brand", async ({ request }) => {
    const response = await request.post(
      "https://qauto.forstudy.space/api/cars",
      {
        headers: {
          cookie: token,
        },
        data: {
          carModelId: 1,
          mileage: 122,
        },
      },
    );

    const body = await response.json();
    expect(response.status()).toBe(400);
    expect(body.status).toBe("error");
    expect(body.message).toBe("Car brand id is required");
  });
});
