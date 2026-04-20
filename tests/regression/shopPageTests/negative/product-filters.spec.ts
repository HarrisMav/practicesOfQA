import { expect, test } from "../../../fixtures/app.fixture";

test.describe("As a visitor, I want to search for products by name so that I can quickly find the tool I want.", () => {
  test("Should not display products with names that do not match the category.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.filterByCategory("Grinder");
    expect(await app.shopPage.productCards.count()).toBe(0);
    expect(await app.shopPage.getNoResultsMessage()).toBe("There are no products found.");
  });
});
