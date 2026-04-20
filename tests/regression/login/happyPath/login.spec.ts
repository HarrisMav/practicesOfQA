import { test, expect } from "../../../fixtures/app.fixture";
import { users } from "../../../../constants/users";

test.describe("As a registered user, I want to log in using my credentials so that I can access my account and purchase tools.", () => {
  test("should be able to login as admin", async ({ app }) => {
    await app.loginPage.goto();
    const adminUser = users.find(user => user.role === "admin") || { email: "", password: "" };
    await app.loginPage.login(adminUser.email, adminUser.password);
    await expect(app.loginPage.page).toHaveURL(
      process.env.BASE_URL + "admin/dashboard",
      { timeout: 5000 },
    );
  });

  test("should be able to login as regular user", async ({ app }) => {
    await app.loginPage.goto();
    const regularUser = users.find(user => user.role === "user") || { email: "", password: "" };
    await app.loginPage.login(regularUser.email, regularUser.password);
    await expect(app.loginPage.page).toHaveURL(
      process.env.BASE_URL + "account",
      { timeout: 5000 },
    );
  });
});
