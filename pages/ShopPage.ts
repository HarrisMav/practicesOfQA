import { Locator, Page, expect } from "@playwright/test";
import { ProductCardComponent } from "./Components/ProductCardComponent";
import { isDisabled } from "../utils/uiState";

export class ShopPage extends ProductCardComponent {
  readonly searchInput: Locator;
  readonly searchSubmitButton: Locator;
  readonly searchResetButton: Locator;
  readonly noResultsMessage: Locator;
  readonly pagination: Locator;
  readonly paginationPrevButton: Locator;
  readonly paginationNextButton: Locator;
  readonly allCategories: Locator;


  constructor(page: Page) {
    super(page);

    this.searchInput = page.locator("[data-test=\"search-query\"]");
    this.searchSubmitButton = page.locator("[data-test=\"search-submit\"]");
    this.searchResetButton = page.locator("[data-test=\"search-reset\"]");

    this.pagination = page.locator(".pagination");
    this.paginationPrevButton = this.pagination.locator("li").first();
    this.paginationNextButton = this.pagination.locator("li").last();

    this.noResultsMessage = page.locator("[data-test=\"no-results\"]");
    // All category checkboxes (dynamic IDs)
    this.allCategories = page.locator("[data-test^=\"category-\"]");
  }

  async goto() {
    await this.page.goto("/", {
      waitUntil: "networkidle",
    });
  }

  async getNoResultsMessage() {
    return await this.noResultsMessage.textContent();
  }

  async goToNextPage(): Promise<boolean> {
    if (await isDisabled(this.paginationNextButton)) {
      console.log("Next button is disabled, not clicking.");
      return false;
    }

    await this.paginationNextButton.click();
    return true;
  }

  async goToPreviousPage(): Promise<boolean> {
    if (await isDisabled(this.paginationPrevButton)) {
      console.log("Previous button is disabled, not clicking.");
      return false;
    }

    await this.paginationPrevButton.click();
    return true;
  }

  // This method is a bit more complex because we need to wait for the product cards to update after applying the filter
  async filterByCategory(category: string) {
    const previousNames = await this.productCards.allTextContents();

    await this.page.getByRole("checkbox", { name: category }).click();

    await expect(async () => {
      const newNames = await this.productCards.allTextContents();
      expect(newNames).not.toEqual(previousNames);
    }).toPass({ timeout: 5000 });
  }

  async selectProductByName(name: string) {
    await this.page.getByText(name, { exact: true }).click();
  }

  async selectFirstProduct() {
    const allCards = await this.productCards.all();
    await allCards[0].click();
  }

  async validateFirstCardDetails(name: string, price: string) {
    await expect(this.productCards.first().locator("[data-test=\"product-name\"]")).toHaveText(name, { timeout: 5000 });
    await expect(this.productCards.first().locator("[data-test=\"product-price\"]")).toHaveText(price, { timeout: 5000 });
  }

  async searchProduct(name: string) {
    const previousNames = await this.productCards.allTextContents();
    await this.searchInput.fill(name);
    await this.searchSubmitButton.click();
    await expect(async () => {
      const newNames = await this.productCards.allTextContents();
      expect(newNames).not.toEqual(previousNames);
    }).toPass({ timeout: 5000 });
  }

  async resetSearch() {
    await this.searchResetButton.click();
  }

  async categoryByName(name: string): Promise<Locator> {
    return this.page
      .locator("[data-test^=\"category-\"]")
      .filter({ hasText: name });
  }

  async selectCategory(name: string) {
    const category = await this.categoryByName(name);
    await category.check();
  }
}
