import { test } from "../../../fixtures/app.fixture";

test.describe("As a visitor, I want to search for products by name so that I can quickly find the tool I want.", () => {
  test("Should display a list of products with names.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.filterByCategory("Chisels");
    await app.shopPage.validateAllCardsHaveNameWith("Chisel");
  });

  test("Should display only products with exact names.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.filterByCategory("Hammer");
    await app.shopPage.filterByCategory("Chisels");
    await app.shopPage.validateCardsCanHaveMultipleCategories(["Hammer", "Chisels"]);
  });
});
