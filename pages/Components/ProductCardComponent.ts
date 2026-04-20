import { Locator, Page, expect } from "@playwright/test";
import { NavBarComponent } from "./NavBarComponent";

export class ProductCardComponent extends NavBarComponent {
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);

    this.productCards = page.locator(".card");
  }

  private getName(card: Locator): Locator {
    return card.locator("[data-test=\"product-name\"]");
  }

  private getPrice(card: Locator): Locator {
    return card.locator("[data-test=\"product-price\"]");
  }

  private getImage(card: Locator): Locator {
    return card.locator("img");
  }

  private getActiveCo2(card: Locator): Locator {
    return card.locator(".co2-letter.active");
  }

  // -----------------------------
  // VALIDATION METHOD
  // -----------------------------
  async validateAllCardsHaveValidData() {
    const count = await this.productCards.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const card = this.productCards.nth(i);

      await expect(card).toHaveAttribute(
        "href",
        /\/product\/[A-Za-z0-9]+/,
      );

      const name = this.getName(card);
      const price = this.getPrice(card);
      const image = this.getImage(card);
      const co2Active = this.getActiveCo2(card);

      // 1. Name exists and not empty
      await expect(name).toBeVisible();
      await expect(name).not.toHaveText("");

      // 2. Price exists and valid format (basic check)
      await expect(price).toBeVisible();
      const priceText = await price.textContent();
      expect(priceText).toMatch(/\$/); // adjust if currency differs

      // 3. Image is present and has src
      await expect(image).toBeVisible();
      const src = await image.getAttribute("src");
      expect(src).toBeTruthy();
      expect(src!.length).toBeGreaterThan(5);

      // 4. At least one active CO2 indicator
      await expect(co2Active).toBeVisible();
    }
  }

  async validateAllCardsHaveNameWith(name: string) {
    const count = await this.productCards.count();
    await expect(async () => {
      const count = await this.productCards.count();
      expect(count).toBeGreaterThan(0);
    }).toPass({ timeout: 5000 });
    for (let i = 0; i < count; i++) {
      const card = this.productCards.nth(i);
      const nameLocator = this.getName(card);
      console.log(`Validating card ${i + 1}/${count} has name containing: ${name}`);
      await expect(nameLocator).toContainText(name, { timeout: 5000 });
    }
  }

  async validateCardsCanHaveMultipleCategories(categories: string[]) {
    const count = await this.productCards.count();
    await expect(async () => {
      const count = await this.productCards.count();
      expect(count).toBeGreaterThan(0);
    }).toPass({ timeout: 5000 });
    for (let i = 0; i < count; i++) {
      const card = this.productCards.nth(i);
      const nameLocator = this.getName(card);
      const nameText = await nameLocator.textContent();
      const matchesCategory = categories.some(category => nameText?.toLowerCase()?.includes(category.toLowerCase()));
      expect(matchesCategory).toBeTruthy();
    }
  }

  async validateFirstCardDetails(name: string, price: string) {
    const firstCard = this.productCards.first();
    await expect(this.getName(firstCard)).toHaveText(name);
    await expect(this.getPrice(firstCard)).toHaveText(price);
  }
}
