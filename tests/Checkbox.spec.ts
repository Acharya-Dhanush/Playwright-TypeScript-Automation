import { test, expect } from "@playwright/test";

test("Open Application", async ({ page }) => {
    // Open Apllication URL
    await page.goto('/');
    await page.waitForTimeout(5000);

    // By Checkbox Handling
    // await page.locator("//input[@id='sunday']").check();
    // await page.waitForTimeout(5000);


    await page.locator("//input[contains(@id,'day')]").nth(1).check();
    await page.waitForTimeout(5000);

    // checkbox handling 2nd way
    // craeting list of checkbox
    const checkBoxList = page.locator("//input[contains(@id,'day')]")
    await page.waitForTimeout(5000);
    // get total number of checkbox
    const count = await checkBoxList.count();
    console.log("Total Checkbox:" + count);

    // select first checkbox
    await checkBoxList.nth(0).click();
    await page.waitForTimeout(5000);

    // deselect first checkbox
    await checkBoxList.nth(1).click();
    await page.waitForTimeout(5000);


    // by using for loop select all checkbox
    const checkBoxList1 = page.locator("//input[contains(@id,'day')]")
    await page.waitForTimeout(5000);

    const checkBoxCount = await checkBoxList1.count();
    console.log("Total Checkbox:" + checkBoxCount);

    for (let i =0; i<checkBoxCount; i++){
        await  checkBoxList1.nth(i).click();
        await page.waitForTimeout(5000);
    }
});

