import { defineConfig, devices } from '@playwright/test'

/**
 * E2E tests run against the Vite dev server on port 4173 (not the default
 * 5173, which is often taken by other projects). Set CI=1 in CI runs so the
 * server is always started fresh and failures retry once.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run dev -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    {
      name: 'chrome',
      // Locally, drive the system-installed Chrome so no browser download is
      // needed. CI installs its own chromium via `playwright install`.
      use: {
        ...devices['Desktop Chrome'],
        ...(process.env.CI ? {} : { channel: 'chrome' }),
      },
    },
  ],
})
