import { describe } from "node:test";
import { test, expect } from "../../../fixtures/app.fixture";

describe("As a logged-in user, I want to update quantities or remove items from my cart so that I can manage my purchase.", () => {
  test.beforeEach(async ({ page, app }) => {
    await app.loginAsUser(page);
    await app.shopPage.gotoHome();
  });

  test("Should not be able to update the quantity of a product in the cart to 0", async ({ app }) => {
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("1");
    await app.cartPage.goto();
    await app.cartPage.expectCartHasItems(1);
    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());
    await app.cartPage.updateQuantity(0, "0");
    await expect(app.cartPage.quantityInputs.nth(0)).toHaveValue("1");
  });
});
