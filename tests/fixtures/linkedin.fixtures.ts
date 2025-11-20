import { test as base, chromium, Page } from '@playwright/test';
import { Logger } from '../helpers/logger';

type LinkedInFixtures = {
  pageWithLogin: Page;
};

export const test = base.extend<LinkedInFixtures>({
  pageWithLogin: async ({}, use) => {
    Logger.info("Launching browser with persistent Chrome profile...");

    // ⚠️ IMPORTANT: Change path to your real Chrome profile
    const profilePath = 'C:/Users/<your_pc>/AppData/Local/Microsoft/Edge/User Data/Default';

    const context = await chromium.launchPersistentContext(profilePath, {
      headless: false,
      viewport: { width: 1440, height: 900 },
      args: [
        '--disable-blink-features=AutomationControlled',
        '--disable-web-security',
        '--user-agent=Mozilla/5.0'
      ]
    });

    // Pick first opened tab, or create a new one
    let page = context.pages()[0];
    if (!page) {
      page = await context.newPage();
    }

    Logger.success("Profile loaded. Using logged-in session.");

    await use(page);

    Logger.info("Closing persistent browser context...");
    await context.close();
  }
});
