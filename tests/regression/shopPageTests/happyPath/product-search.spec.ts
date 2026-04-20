import { test } from "../../../fixtures/app.fixture";

test.describe("As a visitor, I want to search for products by name so that I can quickly find the tool I want.", () => {
  // This test fails for both since Leather Belt appears in the search results and the test is looking for products with hammer included
  test("Should display a list of products with names.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.searchProduct("Hammer");
    await app.shopPage.validateAllCardsHaveNameWith("Hammer");
    console.log("Test completed: Should display a list of products with names.");
  });

  test("Should display only products with exact names.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.searchProduct("Bolt Cutters");
    await app.shopPage.validateFirstCardDetails("Bolt Cutters", "$48.41");
  });
});
