import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.{js,mjs,ts}',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:3104',
    reducedMotion: 'reduce',
    // Set PW_CHROMIUM_PATH to use a Chromium that is already installed.
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: 'npm run preview -- --port 3104 --strictPort',
    url: 'http://localhost:3104/',
    reuseExistingServer: false,
  },
});
