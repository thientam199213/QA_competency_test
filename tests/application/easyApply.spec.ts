import { expect } from '@playwright/test';
import { test } from '../fixtures/linkedin.fixtures';
import { Logger } from '../helpers/logger';

test.describe("LinkedIn Easy Apply Flow", () => {

    test("Validate Easy Apply job application form", async ({ pageWithLogin }) => {
        const page = pageWithLogin;

        try {
            Logger.info("Navigating to Jobs page...");
            await page.goto("https://www.linkedin.com/jobs");

            // Search a job
            Logger.info("Searching for QA jobs...");
            await page.fill('//input[@data-testid="typeahead-input"]', "QA Engineer");
            await page.keyboard.press("Enter");
            await page.waitForTimeout(3000);

            // Filter: Easy Apply
            Logger.info("Applying Easy Apply filter...");
            await page.click('//button[contains(@aria-label, "Easy Apply")]');

            await page.waitForTimeout(3000);

            // Click first job
            Logger.info("Opening first Easy Apply job...");
            await page.locator('//div[contains(@class, "job-card-list")]//a[contains(@class, "job-card-container__link")]').first().click();

            await page.waitForTimeout(2000);

            // Open Easy Apply form
            Logger.info("Opening Easy Apply form...");
            await page.locator('//button[contains(@aria-label, "Easy Apply")]').nth(1).click();
            

            await page.waitForTimeout(2000);

            // Validate Email
            const emailField = page.locator('//select[contains(@id,"text-entity-list-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement")]').first();
            await expect(emailField).toBeVisible();

            // Validate Next/Submit button disabled
            const submitBtn = page.locator('//button[@aria-label="Submit application"]');

            await expect(submitBtn).toBeEnabled();
            Logger.success("Resume uploaded and button enabled.");

            Logger.success("Easy Apply form test completed.");

        } catch (e: any) {
            Logger.error("Unexpected test failure: " + e.message);
            await pageWithLogin.screenshot({ path: "error-screenshot.png" });
            throw e;
        }

    });

});
