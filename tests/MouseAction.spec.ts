import { test, expect } from "@playwright/test";

test("Open Application", async ({ page }) => {
    // Open Apllication URL
    await page.goto('/');
    await page.waitForTimeout(5000);


    // Mouse Actions :Hover, Right Click, Double Click
    await page.getByText('Point Me').hover();
    await page.waitForTimeout(5000);
    // double click
    await page.getByText('Copy Text').dblclick();
    await page.waitForTimeout(5000);

    // Drag and Drop
    await page.locator('#draggable').dragTo(await page.locator('#droppable'));
    await page.waitForTimeout(5000);

    //Right click
    await page.getByText('Copy Text').click({ button: 'right' });
    await page.waitForTimeout(5000);



});

