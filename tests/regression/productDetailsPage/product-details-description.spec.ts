import { test } from "../../fixtures/app.fixture";

test.describe("As a visitor, I want to view detailed information about a specific tool so that I can learn more before purchasing.", () => {
  test("Should be able to see name, description, price, and image the “Add to Cart” button is visible and enabled.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.selectFirstProduct();
    await app.productDetailsPage.validateProductDetailsVisible();
  });
});
