import { defineConfig, devices } from "@playwright/test";

const baseURL = "https://127.0.0.1:4173";

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  use: { ignoreHTTPSErrors: true, baseURL, reducedMotion: "reduce" },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 5"] },
  ],
  webServer: {
    command: "python3 e2e/serve.py",
    url: baseURL,
    ignoreHTTPSErrors: true,
  },
});
