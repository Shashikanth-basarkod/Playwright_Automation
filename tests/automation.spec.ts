import {test, expect} from '@playwright/test'
test ('Step by Step automation', async({ page })=>{
    await page.goto("https://automationstepbystep.com/");
    await page.locator("//li[@id='menu-item-4595']//a[normalize-space()='About']").click();
    await page.getByPlaceholder('Search').fill('Playwright')
    await page.locator("//input[@class='submit search_submit']").click();
    await page.screenshot({path: 'PlaywrightPage.png'});
    await page.waitForTimeout(3000);
    
})