import { describe } from "node:test";
import { test, expect } from "../../../fixtures/app.fixture";

describe("As a logged-in user, I want to complete the checkout process so that I can buy my selected tools.", () => {
  test.beforeEach(async ({ page, app }) => {
    await app.loginAsUser(page);
    await app.shopPage.gotoHome();
  });

  test("Should be able to complete the checkout process", async ({ app }) => {
    const productName = "Bolt Cutters";
    await app.shopPage.searchProduct(productName);
    await app.shopPage.validateFirstCardDetails(productName, "$48.41");
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.getPrice().then((price) => {
      expect(price).toBe("48.41");
    });
    await app.productDetailsPage.addToCart();
    await app.cartPage.goto();
    await app.cartPage.validateProductInCart(productName, "$48.41");
    await app.cartPage.proceedToCheckout();
    await app.cartPage.proceedToCheckoutPastSignIn();
    await app.cartPage.fillCheckoutForm("USA", "California", "90001", "123", "Main St", "Los Angeles");
    await app.cartPage.proceedToCheckoutPastAddress();
    await app.cartPage.selectPaymentMethod("Cash on Delivery");
    await app.cartPage.confirmOrder();
    await app.cartPage.validateOrderConfirmation();
    await app.cartPage.confirmOrder();
    await app.cartPage.expectOrderConfirmationVisible();
  });

  // test("Should be able to view order history after completing a purchase", async ({ app }) => {
  // const productName = "Bolt Cutters";
  // await app.shopPage.searchProduct(productName);
  // await app.shopPage.selectFirstProduct();
  // await app.productDetailsPage.addToCart();
  // await app.cartPage.goto();
  // await app.cartPage.proceedToCheckout();
  // await app.cartPage.proceedToCheckoutPastSignIn();
  // await app.cartPage.fillCheckoutForm("USA", "California", "90001", "123", "Main St", "Los Angeles");
  // await app.cartPage.proceedToCheckoutPastAddress();
  // await app.cartPage.selectPaymentMethod("Cash on Delivery");
  // await app.cartPage.confirmOrder();
  // await app.cartPage.validateOrderConfirmation();
  // await app.cartPage.confirmOrder();
  // const invoiceNumber = await app.cartPage.getInvoiceNumber();
  // expect(invoiceNumber).toMatch(/^INV-\d+$/);
  // await app.shopPage.gotoMenuOption("My account");
  // console.log('aa');

  // Navigate to order history
  // await app.accountPage.gotoOrderHistory();
  // await app.orderHistoryPage.validateOrderInHistory(productName, "$48.41");
  // });
});
