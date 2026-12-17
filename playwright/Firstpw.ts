import { chromium } from "playwright";

async function openBrowser() {

    const browser = await chromium.launch({
        headless: false
    })

    const page = await browser.newPage();

    await page.goto("https://www.myntra.com/men-tshirts")
    console.log("Application Lauched");

}

openBrowser()