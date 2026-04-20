import { Locator, Page, expect } from "@playwright/test";

export class ProductDetailsPage {
  readonly page: Page;

  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;

  readonly decreaseQuantityButton: Locator;
  readonly quantityInput: Locator;
  readonly increaseQuantityButton: Locator;

  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.productName = page.locator("[data-test=\"product-name\"]");
    this.productDescription = page.locator("[data-test=\"product-description\"]");
    this.productPrice = page.locator("[data-test=\"unit-price\"]");

    this.decreaseQuantityButton = page.locator("[data-test=\"decrease-quantity\"]");
    this.quantityInput = page.locator("[data-test=\"quantity\"]");
    this.increaseQuantityButton = page.locator("[data-test=\"increase-quantity\"]");

    this.addToCartButton = page.locator("[data-test=\"add-to-cart\"]");
  }

  async getPrice(): Promise<string | null> {
    await expect(this.productPrice).toBeVisible();
    return this.productPrice.textContent() || null;
  }

  async addToCart() {
    await expect(this.addToCartButton).toBeVisible();
    await expect(this.addToCartButton).toBeEnabled();

    await this.addToCartButton.click();
    await expect(this.page.getByRole("alert")).toContainText("Product added to shopping cart.");
  }

  async validateProductDetailsVisible() {
    await expect(this.productName).toBeVisible();
    await expect(this.productDescription).toBeVisible();
    await expect(this.productPrice).toBeVisible();

    await expect(this.addToCartButton).toBeVisible();
    await expect(this.addToCartButton).toBeEnabled();
  }

  async validateProductDetailsIsEmpty() {
    await expect(this.page.getByText("Related products")).toBeVisible();
    await expect(this.page.locator("[data-test=\"product-name\"]")).toHaveCount(0);
  }
}
