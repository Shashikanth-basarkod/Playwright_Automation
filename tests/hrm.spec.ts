import {test, expect} from '@playwright/test'

test ('Valid inputs', async ({ page })=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(3000);
    //await page.locator("//span[normalize-space()='My Info']").click();
    //await page.locator("//input[@name='firstName']").fill('Shashikanth');
})
 test ('Invalid inputs-Username', async({ page })=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('admin2')
    await page.getByPlaceholder('Password').fill('admin123');
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(3000);

 })
 test ('Invalid inputs-Password', async({ page })=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin12');
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(3000);

 })
