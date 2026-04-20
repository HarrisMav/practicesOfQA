import { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

export abstract class NavBarComponent {
  readonly page: Page;
  readonly cart: Locator;
  readonly signIn: Locator;
  readonly home: Locator;
  readonly menu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cart = page.locator("[data-test=\"nav-cart\"]");
    this.signIn = page.locator("[data-test=\"nav-sign-in\"]");
    this.home = page.locator("[data-test=\"nav-home\"]");
    this.menu = page.locator("[data-test=\"nav-menu\"]");
  }

  async gotoCart() {
    await this.cart.click();
  }

  async gotoMenuOption(option: string) {
    await expect(this.menu).toBeVisible();
    await this.menu.click();
    await this.page.locator(`[data-test='${option}']`).click();
  }

  async gotoSignIn() {
    await this.signIn.click();
  }

  async gotoHome() {
    await this.home.click();
  }
}
