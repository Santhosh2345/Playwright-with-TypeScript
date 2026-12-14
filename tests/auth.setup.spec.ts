
import { test as setup, expect } from '@playwright/test';
import { join } from 'node:path';
console.log(__dirname)
const authFile = join(__dirname,'../playwright/.auth/auth.json');

setup('authenticate', async ({ page }, testInfo) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await page.context().storageState({ path: authFile });
});