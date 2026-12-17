import { test, expect } from "@playwright/test";

test("Open Application", async ({ page }) => {
    // Open Apllication URL
    await page.goto('/');
    await page.waitForTimeout(5000);
    await page.goto('/p/playwrightpractice.html');
    await page.waitForTimeout(5000);

    // Reload the page
    await page.reload();
    await page.waitForTimeout(5000);

    // Navigate to Forward in the History
    await page.goForward();
    await page.waitForTimeout(5000);

    // Navigate to Back in the History
    await page.goBack();
    await page.waitForTimeout(5000);

    // get current page Tittle and url
    console.log(await page.title());
    await page.waitForTimeout(5000);

    console.log(await page.url());
    await page.waitForTimeout(5000);


    // click Action

    await page.locator("//button[@name='start']").click();
    await page.waitForTimeout(5000);

    await page.getByRole('button', { name: 'stop' }).click();
    await page.waitForTimeout(5000);

    await page.getByText('Simple Alert').click({ force: true });
    await page.waitForTimeout(5000);


    // await page.goBack();
    // await page.waitForTimeout(5000);

    // Keyboard actions Enter data in input field
    await page.locator('#name').fill('dhanush');
    await page.waitForTimeout(5000);

    await page.keyboard.press('Tab');
    await page.waitForTimeout(5000);

    await page.keyboard.type('dhanush@123');
    await page.waitForTimeout(5000);

    await page.keyboard.press('Enter');



});

