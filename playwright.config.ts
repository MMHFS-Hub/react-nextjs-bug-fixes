import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  reporter: "list",
  fullyParallel: true,
  use: {
    baseURL: "http://localhost:4173",
    // Bug 7 needs a visitor who is not in the time zone of the server.
    timezoneId: "Asia/Karachi",
    launchOptions: { executablePath: process.env["CHROME_PATH"] },
    channel: process.env["CHROME_PATH"] ? undefined : "chrome",
  },
  webServer: {
    command: "npm run build && npx vite preview lab --port 4173",
    url: "http://localhost:4173",
    timeout: 120_000,
  },
});
