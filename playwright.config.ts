import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load .env before tests run
dotenv.config();

export default defineConfig({
  timeout: 60 * 1000,
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium-desktop',
      use: { browserName: 'chromium' }
    },
    {
      name: 'edge-desktop',
      use: { channel: 'msedge' }
    },
    {
      name: 'iphone-13',
      use: { ...devices['iPhone 13'] }
    },
    {
      name: 'galaxy-s9',
      use: { ...devices['Galaxy S9+'] }
    }
  ],

  // Save cookies and sessions
  outputDir: 'test-results/'
});
