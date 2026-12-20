import { defineConfig } from "@playwright/test";

const port = Number(process.env.E2E_PORT ?? 3100);
const executablePath = process.env.PLAYWRIGHT_CHROME_PATH; // optional: use an already-installed Chrome

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, launchOptions: { executablePath, args: executablePath ? ["--no-sandbox"] : [] } },
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}/en`,
    reuseExistingServer: true,
    timeout: 120_000,
    env: { API_BASE_URL: process.env.API_BASE_URL ?? "http://127.0.0.1:9" },
  },
});
