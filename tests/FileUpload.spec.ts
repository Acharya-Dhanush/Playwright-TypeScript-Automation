import { test, expect } from "@playwright/test";

test("Open Application", async ({ page }) => {
    // Open Apllication URL
    await page.goto('/');
    await page.waitForTimeout(5000);

    // Single file upload
    await page.locator("//input[@id='singleFileInput']").setInputFiles('C:/Users/dhanu/Downloads/Dhanush kumar QA Automation.pdf');
    await page.waitForTimeout(5000);


    // Multiple file upload
    await page.locator("//input[@id='multipleFilesInput']").setInputFiles(['C:/Users/dhanu/Downloads/OfferLetter.pdf', 'C:/Users/dhanu/Downloads/Dhanush Kumar QA Engineer.pdf']);
    await page.waitForTimeout(5000);
});

