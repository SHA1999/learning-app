import { defineConfig } from "@playwright/test";
const baseURL = process.env.STUDIA_URL || "http://127.0.0.1:3050";
export default defineConfig({
  testDir: "tests",
  timeout: 60000,
  expect: { timeout: 10000 },
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || "chrome",
    screenshot: "only-on-failure",
  },
  webServer: process.env.STUDIA_URL
    ? undefined
    : {
        command: "npm run dev",
        url: baseURL,
        env: {
          NEXT_PUBLIC_SUPABASE_URL: "",
          NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "",
        },
        reuseExistingServer: true,
        timeout: 120000,
      },
});
