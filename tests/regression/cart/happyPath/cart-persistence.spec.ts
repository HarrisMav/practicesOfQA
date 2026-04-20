import { describe } from "node:test";
import { test, expect } from "../../../fixtures/app.fixture";

describe("As a visitor, I want to add products to my cart and have the cart persist across navigation so that I can continue shopping without losing my selected items.", () => {
  test.beforeEach(async ({ page, app }) => {
    await app.loginAsUser(page);
    await app.shopPage.gotoHome();
  });

  test("Should be able to add product and persist cart across navigation", async ({ app }) => {
    await app.shopPage.goto();
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("1");

    await app.cartPage.goto();

    await app.cartPage.expectCartHasItems(1);

    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());

    await app.cartPage.continueShoppingButton.click();
    await expect(app.cartPage.page).toHaveURL(process.env.BASE_URL || "", { timeout: 5000 });

    await app.cartPage.goto();
    await app.cartPage.expectCartHasItems(1);
  });

  test("Should persist quantity of items in cart across navigation", async ({ app }) => {
    await app.shopPage.goto();
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.addToCart();
    await expect(app.shopPage.cart).toHaveText("1");

    await app.cartPage.goto();

    await app.cartPage.expectCartHasItems(1);

    const names = await app.cartPage.getItemNames();
    expect(names[0]).toContain(productName?.trim());

    const quantity = await app.cartPage.quantityInputs.nth(0).inputValue().then(value => parseInt(value));
    expect(quantity).toBe(1);
    await app.cartPage.continueShoppingButton.click();
    await expect(app.cartPage.page).toHaveURL(process.env.BASE_URL || "", { timeout: 5000 });

    await app.cartPage.goto();
    await app.cartPage.expectCartHasItems(1);
  });
});
