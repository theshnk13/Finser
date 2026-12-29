import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3100';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 45_000,
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    viewport: { width: 1366, height: 768 },
    colorScheme: 'light',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chromium',
        ...(process.env.E2E_CHROMIUM_PATH?.trim()
          ? { launchOptions: { executablePath: process.env.E2E_CHROMIUM_PATH.trim() } }
          : {}),
      },
    },
  ],
  webServer: process.env.E2E_SKIP_WEBSERVER === '1'
    ? undefined
    : {
        command: 'node scripts/start-standalone.mjs -p 3100 -H 127.0.0.1',
        url: `${baseURL}/api/health`,
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
