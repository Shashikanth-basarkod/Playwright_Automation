import { test, expect } from '@playwright/test';

test('todo test @sanity', async ({ page }) => {
  await page.goto('https://todomvc.com/');
  await page.getByRole('link', { name: 'React New', exact: true }).click();
  await page.getByTestId('text-input').fill('play');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('cricket');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('ground');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('tennis ball');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'play' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'ground' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.getByRole('link', { name: 'Active' })).toBeVisible();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByText('cricket').click();
  //await page.getByRole('listitem').filter({ hasText: 'cricket' }).getByTestId('todo-item-toggle').check();
});