import { Locator, Page, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  readonly googleSignInButton: Locator;
  readonly registerLink: Locator;
  readonly forgotPasswordLink: Locator;

  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly loginError: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.locator("[data-test=\"email\"]");
    this.passwordInput = page.locator("[data-test=\"password\"]");
    this.loginButton = page.locator("[data-test=\"login-submit\"]");

    this.googleSignInButton = page.locator(".google-sign-in-button");
    this.registerLink = page.locator("[data-test=\"register-link\"]");
    this.forgotPasswordLink = page.locator("[data-test=\"forgot-password-link\"]");

    this.emailError = page.locator("[data-test=\"email-error\"]");
    this.passwordError = page.locator("[data-test=\"password-error\"]");
    this.loginError = page.locator("[data-test=\"login-error\"]");
  }

  async goto() {
    await this.page.goto("/auth/login");
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithInvalidCredentials(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectEmailErrorVisible() {
    await expect(this.emailError).toBeVisible();
  }

  async expectPasswordErrorVisible() {
    await expect(this.passwordError).toBeVisible();
  }

  async expectLoginErrorVisible() {
    await expect(this.loginError).toBeVisible();
  }
}
