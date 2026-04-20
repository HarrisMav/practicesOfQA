import { test } from "../../../fixtures/app.fixture";

test.describe("As a visitor, I want to view a list of available tools so that I can browse what is for sale.", () => {
  test("Should display a list of products with names, images, and prices.", async ({ app }) => {
    await app.shopPage.goto();
    await app.shopPage.validateAllCardsHaveValidData();
  });

  // In a shop like Amazon you wouldn't do that but the scale of this is quite small so I can loop through them all
  // In each page I wait until all calls to the network are made
  test("Should handle pagination correctly to show more products", async ({ page, app }) => {
    await app.shopPage.goto();
    while (await app.shopPage.goToNextPage()) {
      await page.waitForLoadState("networkidle");
      await app.shopPage.validateAllCardsHaveValidData();
    }
  });
});
