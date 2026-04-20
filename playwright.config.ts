import { defineConfig } from "@playwright/test";
import { getRequiredEnv } from "./utils/env";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["html", { outputFolder: "playwright-report", open: "never" }]],
  timeout: 30 * 1000,
  retries: 1,
  workers: 2,
  use: {
    baseURL: getRequiredEnv("BASE_URL"),
    viewport: { width: 1900, height: 1200 },
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },
});
