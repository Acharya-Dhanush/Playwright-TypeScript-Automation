import { test, expect } from "@playwright/test";

test("Open Application", async ({ page }) => {
    // Open Apllication URL
    await page.goto('/');
    await page.waitForTimeout(5000);

    // By Radiobutton Handling
    // await page.locator("//input[@id='sunday']").check();
    // await page.waitForTimeout(5000);


    await page.locator("//input[@name='gender']").nth(0).check();
    await page.waitForTimeout(5000);

    // Radiobutton handling 2nd way
    // craeting list of radiobutton
    const radioButtonList = page.locator("//input[@name='gender']")
    await page.waitForTimeout(5000);
    // get total number of radiobutton
    const count = await radioButtonList.count();
    console.log("Total Radiobutton:" + count);


    // click fame radiobutton
    await radioButtonList.nth(1).click();
    await page.waitForTimeout(5000);


    // by using for loop select all radiobutton
    const radioButtonList1 = page.locator("//input[@name='gender']")
    await page.waitForTimeout(5000);

    const radioButtonCount = await radioButtonList1.count();

    for (let i =0; i<radioButtonCount; i++){
        await  radioButtonList1.nth(i).click();
        await page.waitForTimeout(5000);
    }
});


