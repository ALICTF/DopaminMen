import { defineConfig, devices } from '@playwright/test';

const port = 3200;

// روی خروجی نهایی اجرا می‌شود؛ پیش از آن: npm run build
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 2,
  use: { baseURL: `http://localhost:${port}`, channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: { command: `npx next start -p ${port}`, port, reuseExistingServer: false },
});
