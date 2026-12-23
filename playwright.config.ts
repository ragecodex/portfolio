import { defineConfig, devices } from "@playwright/test";

const baseURL = "https://127.0.0.1:4173";

export default defineConfig({
  testDir: "./e2e",
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    ["json", { outputFile: "test-results/results.json" }],
  ],
  forbidOnly: !!process.env.CI,
  use: {
    ignoreHTTPSErrors: true,
    baseURL,
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 5"] },
  ],
  webServer: {
    command: "node e2e/serve.ts",
    url: baseURL,
    ignoreHTTPSErrors: true,
  },
});
