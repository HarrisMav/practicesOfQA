import { Page } from "@playwright/test";
import { ShopPage } from "../../pages/ShopPage";
import { ProductDetailsPage } from "../../pages/ProductDetailsPage";
import { LoginPage } from "../../pages/LoginPage";
import { CartPage } from "../../pages/CartPage";
import { users } from "../../constants/users";
import { expect } from "@playwright/test";

export class App {
  readonly shopPage: ShopPage;
  readonly productDetailsPage: ProductDetailsPage;
  readonly loginPage: LoginPage;
  readonly cartPage: CartPage;

  constructor(page: Page) {
    this.shopPage = new ShopPage(page);
    this.productDetailsPage = new ProductDetailsPage(page);
    this.loginPage = new LoginPage(page);
    this.cartPage = new CartPage(page);
  }

  async loginAsUser(page: Page) {
    const user = users.find(u => u.role === "user");

    await this.loginPage.goto();
    await this.loginPage.login(user?.email || "", user?.password || "");

    await expect(page).toHaveURL("account", { timeout: 5000 });
  }

  async loginAsAdmin(page: Page) {
    const user = users.find(u => u.role === "admin");

    await this.loginPage.goto();
    await this.loginPage.login(user?.email || "", user?.password || "");

    await expect(page).toHaveURL("**/admin/dashboard", { timeout: 5000 });
  }
}
