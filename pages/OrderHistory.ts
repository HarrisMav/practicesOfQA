import { Locator, Page } from "@playwright/test";

export class OrderHistoryPage {
  readonly page: Page;
  readonly orders: Locator;
  readonly orderDates: Locator;
  readonly orderTotals: Locator;
  readonly orderItems: Locator;

  constructor(page: Page) {
    this.page = page;

    this.orders = page.locator(".order-item");
    this.orderDates = page.locator(".order-date");
    this.orderTotals = page.locator(".order-total");
    this.orderItems = page.locator(".order-products");
  }

  async goto() {
    await this.page.goto("/orders");
  }

  async openOrder(index: number) {
    await this.orders.nth(index).click();
  }
}
