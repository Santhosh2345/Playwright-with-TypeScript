
import { test as setup, expect } from '@playwright/test';
import { join } from 'node:path';
import { LoginPage } from '../../../Pages/Login-Page';

const user2authFile = './playwright/.auth/user2auth.json';

setup('User2_authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/');

  await loginPage.login('problem_user', 'secret_sauce')

  await expect(page).toHaveURL(/inventory.html/);

  await page.context().storageState({ path: user2authFile });
  console.log("User 2 setup executed")
});