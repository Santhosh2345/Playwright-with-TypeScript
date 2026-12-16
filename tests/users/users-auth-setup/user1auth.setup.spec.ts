
import { test as setup, expect } from '@playwright/test';
import { join } from 'node:path';
import { LoginPage } from '../../../Pages/Login-Page';

const user1authFile = './playwright/.auth/user1auth.json';

setup('User1_authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await page.goto('/');

  await loginPage.login('standard_user', 'secret_sauce')

  await expect(page).toHaveURL(/inventory.html/);

  await page.context().storageState({ path: user1authFile });
  console.log("User 1 setup executed")
});