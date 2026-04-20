import { describe } from "node:test";
import { test, expect } from "../../../fixtures/app.fixture";

describe("As a logged-in user, I want to update quantities or remove items from my cart so that I can manage my purchase.", () => {
  test.beforeEach(async ({ page, app }) => {
    await app.loginAsUser(page);
    await app.shopPage.gotoHome();
  });

  test("Should be able to remove product from the cart", async ({ app }) => {
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("1");
    await app.cartPage.goto();
    await app.cartPage.expectCartHasItems(1);
    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());
    await app.cartPage.removeItem(0);
    await app.cartPage.expectCartHasItems(0);
  });

  test("Should remove item without removing everything", async ({ app }) => {
    const productName = "Bolt Cutters";
    const secondProductName = "Combination Pliers";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await app.shopPage.goto();
    await app.shopPage.searchProduct(secondProductName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("2");

    await app.cartPage.goto();

    await app.cartPage.expectCartHasItems(2);
    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());
    expect(names[1]).toContain(secondProductName?.trim());

    await app.cartPage.removeItem(0);
    await app.cartPage.expectCartHasItems(1);
    const remainingNames = await app.cartPage.getItemNames();
    expect(remainingNames[0]).toContain(secondProductName?.trim());

  });
});
