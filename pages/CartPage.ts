import { Locator, Page, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;

  readonly cartItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly quantityInputs: Locator;
  readonly removeButtons: Locator;

  readonly totalPrice: Locator;
  readonly checkoutButton: Locator;
  readonly checkoutButton2: Locator;
  readonly checkoutButton3: Locator;
  readonly continueShoppingButton: Locator;

  readonly cartCountryInput: Locator;
  readonly cartStateInput: Locator;
  readonly cartPostalCodeInput: Locator;
  readonly cartHouseNumberInput: Locator;
  readonly cartStreetInput: Locator;
  readonly cartCityInput: Locator;

  readonly confirmOrderButton: Locator;
  readonly paymentMethodSelect: Locator;
  readonly orderConfirmationMessage: Locator;
  readonly orderConfirmation: Locator;

  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartItems = page.locator("tbody > tr");

    this.itemNames = page.locator("[data-test=\"product-title\"]");
    this.itemPrices = page.locator("[data-test=\"product-price\"]");
    this.quantityInputs = page.locator("[data-test=\"product-quantity\"]");
    this.removeButtons = page.locator(".btn.btn-danger");

    this.cartCountryInput = page.locator("[data-test=\"country\"]");
    this.cartStateInput = page.locator("[data-test=\"state\"]");
    this.cartPostalCodeInput = page.locator("[data-test=\"postal_code\"]");
    this.cartHouseNumberInput = page.locator("[data-test=\"house_number\"]");
    this.cartStreetInput = page.locator("[data-test=\"street\"]");
    this.cartCityInput = page.locator("[data-test=\"city\"]");

    this.totalPrice = page.locator("[data-test=\"cart-total\"]");
    this.checkoutButton = page.locator("[data-test=\"proceed-1\"]");
    this.checkoutButton2 = page.locator("[data-test=\"proceed-2\"]");
    this.checkoutButton3 = page.locator("[data-test=\"proceed-3\"]");
    this.continueShoppingButton = page.locator("[data-test=\"continue-shopping\"]");

    this.paymentMethodSelect = page.locator("[data-test=\"payment-method\"]");
    this.confirmOrderButton = page.locator("[data-test=\"finish\"]");
    this.orderConfirmationMessage = page.locator("[data-test=\"payment-success-message\"]");
    this.orderConfirmation = page.locator("#order-confirmation");

    this.cartBadge = page.locator(".cart-count");
  }

  async goto() {
    await this.page.goto("/checkout");
  }

  async removeItem(index: number) {
    await this.removeButtons.nth(index).click();
  }

  async updateQuantity(index: number, quantity: string) {
    await this.quantityInputs.nth(index).fill(quantity);
    await this.page.keyboard.press("Enter", { delay: 100 });
    await expect(
      this.page.getByRole("alert"),
    ).toContainText("Product quantity updated.");
  }

  async getItemNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map(p => parseFloat(p.replace(/[^\d.]/g, "")));
  }

  async getLineTotals(): Promise<number[]> {
    const totals = await this.page.locator("[data-test=\"line-price\"]").allTextContents();
    return totals.map(t => parseFloat(t.replace(/[^\d.]/g, "")));
  }

  async getCartTotal(): Promise<number> {
    const text = await this.totalPrice.textContent();
    return parseFloat(text!.replace(/[^\d.]/g, ""));
  }

  async expectCartHasItems(count: number) {
    await expect(this.cartItems).toHaveCount(count, { timeout: 5000 });
  }

  async validateProductInCart(name: string, price: string) {
    for (let i = 0; i < await this.itemNames.count(); i++) {
      const itemName = await this.itemNames.nth(i).textContent();
      if (itemName?.trim() === name) {
        const itemPrice = await this.itemPrices.nth(i).textContent();
        await expect(async () => {
          expect(itemPrice).toEqual(price);
        }).toPass({ timeout: 5000 });
        return;
      }
    }
  }

  async proceedToCheckout() {
    await expect(this.checkoutButton).toBeVisible({ timeout: 5000 });
    await this.checkoutButton.click();
  }

  async proceedToCheckoutPastSignIn() {
    await expect(this.checkoutButton2).toBeVisible({ timeout: 5000 });
    await this.checkoutButton2.click();
  }

  async proceedToCheckoutPastAddress() {
    await expect(this.checkoutButton3).toBeVisible({ timeout: 5000 });
    await this.checkoutButton3.click();
  }

  async fillCheckoutForm(country: string, state: string, postalCode: string, houseNumber: string, street: string, city: string) {
    await expect(this.cartCountryInput).toBeVisible({ timeout: 5000 });
    await expect(this.cartStateInput).toBeVisible({ timeout: 5000 });
    await expect(this.cartPostalCodeInput).toBeVisible({ timeout: 5000 });
    await expect(this.cartHouseNumberInput).toBeVisible({ timeout: 5000 });
    await expect(this.cartStreetInput).toBeVisible({ timeout: 5000 });
    await expect(this.cartCityInput).toBeVisible({ timeout: 5000 });
    await this.cartCountryInput.fill(country);
    await this.cartStateInput.fill(state);
    await this.cartPostalCodeInput.fill(postalCode);
    await this.cartHouseNumberInput.fill(houseNumber);
    await this.cartStreetInput.fill(street);
    await this.cartCityInput.fill(city);

    await expect(this.cartCountryInput).toHaveValue(country);
    await expect(this.cartStateInput).toHaveValue(state);
    await expect(this.cartPostalCodeInput).toHaveValue(postalCode);
    await expect(this.cartHouseNumberInput).toHaveValue(houseNumber);
    await expect(this.cartStreetInput).toHaveValue(street);
    await expect(this.cartCityInput).toHaveValue(city);
  }

  async selectPaymentMethod(method: string) {
    await expect(this.paymentMethodSelect).toBeVisible({ timeout: 5000 });
    await this.paymentMethodSelect.selectOption({ label: method });
  }

  async confirmOrder() {
    await expect(this.confirmOrderButton).toBeVisible({ timeout: 5000 });
    await this.confirmOrderButton.click({ delay: 500 });
  }

  async validateOrderConfirmation() {
    await expect(this.orderConfirmationMessage).toBeVisible({ timeout: 5000 });
    await expect(this.orderConfirmationMessage).toContainText("Payment was successful");
  }

  async expectOrderConfirmationVisible() {
    await expect(this.orderConfirmation).toBeVisible({ timeout: 5000 });
    await expect(this.orderConfirmation).toContainText("Thanks for your order!", { timeout: 5000 });
  }

  async getInvoiceNumber(): Promise<string> {
    expect(this.orderConfirmation).toBeVisible({ timeout: 5000 });
    const text = await this.orderConfirmation.innerText();
    const match = text.match(/INV-\d+/);
    if (!match) {
      throw new Error("Invoice number not found in confirmation message");
    }
    return match[0];
  }
}
