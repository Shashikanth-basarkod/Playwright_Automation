import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/test_cases');
  
 
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').click();
 
  await page.getByRole('textbox', { name: 'Name' }).fill('SHASHI');

  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('shashiqa5865@gmail.com');
  await page.getByRole('button', { name: 'Signup' }).click();
});