import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/ui',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    // GitHub runners come with Chrome, so CI does not download a browser
    channel: process.env.CI ? 'chrome' : undefined,
    baseURL: process.env.TEST_BASE_URL || 'http://127.0.0.1:4173/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chromium', viewport: { width: 1280, height: 720 } },
    { name: 'mobile-chromium', viewport: { width: 390, height: 844 } },
    { name: 'compact-desktop-chromium', viewport: { width: 1140, height: 900 } },
  ].map(({ name, viewport }) => ({
    name,
    use: { ...devices['Desktop Chrome'], viewport },
  })),
  webServer: {
    command: 'npm run preview -- --host 0.0.0.0 --port 4173',
    url: process.env.TEST_SERVER_URL || 'http://127.0.0.1:4173/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
