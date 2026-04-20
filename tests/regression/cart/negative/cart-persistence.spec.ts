import { describe } from "node:test";
import { test, expect } from "../../../fixtures/app.fixture";

describe("As a visitor, I want to add products to my cart and have the cart persist across navigation so that I can continue shopping without losing my selected items.", () => {
  test.beforeEach(async ({ page, app }) => {
    await app.loginAsUser(page);
    await app.shopPage.gotoHome();
  });

  test("Should not be able to lose the product if I refresh the page", async ({ app }) => {
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("1");

    await app.cartPage.goto();

    await app.cartPage.expectCartHasItems(1);

    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());

    await app.cartPage.page.reload();

    await app.cartPage.expectCartHasItems(1);
    const namesAfterReload = await app.cartPage.getItemNames();
    expect(namesAfterReload[0]).toContain(productName?.trim());
  });

  test("Should not be effecting persistence if I edit quentity and refresh the page", async ({ app }) => {
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("1");

    await app.cartPage.goto();

    await app.cartPage.expectCartHasItems(1);

    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());

    await app.cartPage.updateQuantity(0, "2");
    await expect(app.cartPage.quantityInputs.nth(0)).toHaveValue("2");

    await app.cartPage.page.reload();

    await app.cartPage.expectCartHasItems(1);
    const namesAfterReload = await app.cartPage.getItemNames();
    await expect(async () => {
      expect(namesAfterReload[0]).toContain(productName.trim());
    }).toPass({ timeout: 5000 });
    await expect(app.cartPage.quantityInputs.nth(0)).toHaveValue("2", { timeout: 5000 });
  });
});
