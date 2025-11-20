import { Page } from '@playwright/test';
import * as fs from 'fs';

export const SESSION_FILE = 'linkedin-session.json';

export async function saveSession(page: Page) {
  const storage = await page.context().storageState();
  fs.writeFileSync(SESSION_FILE, JSON.stringify(storage, null, 2));
}

export async function loadSession() {
  if (fs.existsSync(SESSION_FILE)) {
    return JSON.parse(fs.readFileSync(SESSION_FILE, 'utf-8'));
  }
  return null;
}
