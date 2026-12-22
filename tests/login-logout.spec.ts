import { test, expect } from '@playwright/test';

test('Admin login and logout', async ({ page }) => {

  // Open application
  await page.goto('http://localhost:5174/');

  // Login
  await page.getByRole('textbox', { name: 'Username' }).fill('Vijay_admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('Vijay_admin');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  // Handle welcome popup
  await page.getByRole('button', { name: 'Got it' }).click();

  // Verify successful login
  await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible();

  // Logout
  await page.getByRole('button', { name: 'Sign out' }).click();

  // Verify logout
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();

});