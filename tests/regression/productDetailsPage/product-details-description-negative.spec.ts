import { test } from "../../fixtures/app.fixture";

test.describe("As a visitor, I want to filter tools by category so that I can find the type of product I need.", () => {
  test("should show error for invalid product", async ({ page, app }) => {
    await page.goto("/product/invalid-id");
    await app.productDetailsPage.validateProductDetailsIsEmpty();
  });
});

