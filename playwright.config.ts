import { defineConfig, devices } from '@playwright/test'

// Visual regression tests against the built demo (pnpm build:demo).
// Screenshots depend on the OS, so the baselines come from the official Playwright image on
// linux/amd64: in CI as a job container, locally via scripts/visual.sh (Apple `container`).
export default defineConfig({
  testDir: 'tests/visual',
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  forbidOnly: !!process.env.CI,
  // A missing baseline is an error in CI; create it with pnpm test:visual:update.
  updateSnapshots: process.env.CI ? 'none' : 'missing',
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173/pixel-css/',
    contextOptions: { reducedMotion: 'reduce' },
  },
  expect: {
    toHaveScreenshot: { animations: 'disabled', caret: 'hide' },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'node tests/visual/server.ts',
    url: 'http://localhost:4173/pixel-css/',
    reuseExistingServer: !process.env.CI,
  },
})
