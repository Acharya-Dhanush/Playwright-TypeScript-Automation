import { test, expect } from "@playwright/test";

test("Open Application", async ({ page }) => {
    // Open Apllication URL
    await page.goto('/');
    await page.waitForTimeout(5000);

    //  By visible text Dropdown Selection
    await page.locator('#country').selectOption('canada');
    await page.waitForTimeout(5000);

    // By visible label
    await page.locator('#country').selectOption({ label: 'United Kingdom' });
    await page.waitForTimeout(5000);

    // By visible index
    await page.locator('#country').selectOption({ index: 6 });
    await page.waitForTimeout(5000);

    // By Checkbox Handling
    await page.locator("//input[@id='sunday']").check();
    await page.waitForTimeout(5000);

});

