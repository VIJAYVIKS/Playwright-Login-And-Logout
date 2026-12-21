import { test, expect } from '@playwright/test';

test('Admin login', async ({ page }) => {
  await page.goto('http://localhost:5174/');

  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Vijay_admin');

  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Vijay_admin');

  await page.getByRole('button', { name: 'Show Password' }).click();
  await page.getByRole('button', { name: 'Sign in' }).click();
});