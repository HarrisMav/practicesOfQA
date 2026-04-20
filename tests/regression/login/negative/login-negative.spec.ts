import { test, expect } from "../../../fixtures/app.fixture";
import { users } from "../../../../constants/users";

test.describe("As a registered user, I want to log in using my credentials so that I can access my account and purchase tools.", () => {
  test("should not be able to login with invalid email", async ({ app }) => {
    await app.loginPage.goto();
    const adminUser = users.find(user => user.role === "admin") || { email: "", password: "" };
    await app.loginPage.login("Invalid Email", adminUser.password);
    await expect(app.loginPage.page).toHaveURL(
      process.env.BASE_URL + "auth/login",
      { timeout: 5000 },
    );
    await app.loginPage.expectEmailErrorVisible();
  });

  test("should not be able to login with invalid password", async ({ app }) => {
    await app.loginPage.goto();
    const adminUser = users.find(user => user.role === "admin") || { email: "", password: "" };
    await app.loginPage.login(adminUser.email, "Invalid Password");
    await expect(app.loginPage.page).toHaveURL(
      process.env.BASE_URL + "auth/login",
      { timeout: 5000 },
    );
    await app.loginPage.expectLoginErrorVisible();
  });

  test("should not be able to login with empty credentials", async ({ app }) => {
    await app.loginPage.goto();
    await app.loginPage.login("", "");
    await expect(app.loginPage.page).toHaveURL(
      process.env.BASE_URL + "auth/login",
      { timeout: 5000 },
    );
    await app.loginPage.expectEmailErrorVisible();
    await app.loginPage.expectPasswordErrorVisible();
  });
});
