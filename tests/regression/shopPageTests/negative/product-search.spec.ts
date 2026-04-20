import { expect, test } from "../../../fixtures/app.fixture";

test.describe("As a visitor, I want to search for products by name so that I can quickly find the tool I want.", () => {
  test("Should not display a list of products with names that do not match the search query.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.searchProduct("RandomNonExistingProductName");
    await app.shopPage.getNoResultsMessage().then((message) => {
      expect(message).toBe("There are no products found.");
    });
  });
});
