import { test, expect } from "@playwright/test";

test("Open testautomation", async ({ page }) => {
    await page.goto('/');

    let actualURL = page.url();
    let expectedURL = "https://testautomationpractice.blogspot.com/";

    console.log("ACTUAL URL :" + actualURL);
    console.log("EXPECTED URL :" + expectedURL);

    // verifying url
    await expect(actualURL).toBe(expectedURL);
    console.log("URL is Verifyied");

    await page.locator('#name').fill('Dhanush');
    await page.waitForTimeout(5000);

    //By clicking on the web element
    await page.locator("//button[@name='start']").click();
    await page.waitForTimeout(5000);

    await page.getByRole('button', { name: 'stop' }).click();
    await page.waitForTimeout(5000);

    await page.getByText('Simple Alert').click();
    await page.waitForTimeout(5000);


    // Advance  locator 
    await page.locator('.form-group').getByPlaceholder('Enter EMail').fill('dhanush@2123');
    await page.waitForTimeout(5000);

     await page.locator('button').first().click();
     await page.waitForTimeout(5000);

});

