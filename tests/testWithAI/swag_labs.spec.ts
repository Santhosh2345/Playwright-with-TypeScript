import { expect, test, type Page } from '@playwright/test';

test.describe.configure({mode: 'default'})

async function login(page: Page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

// test.beforeEach(async ({ page }) => {
//   await login(page);
// });

test('Step1: adds a random item and verifies it in the cart', async ({ page }) => {
  //await login(page)
  await page.goto('https://www.saucedemo.com/inventory.html');
  const inventoryItems = page.locator('.inventory_item');
  await expect(inventoryItems.first()).toBeVisible();
  const itemCount = await inventoryItems.count();
  expect(itemCount).toBeGreaterThan(0);

  const randomIndex = Math.floor(Math.random() * itemCount);
  const selectedItem = inventoryItems.nth(randomIndex);
  const itemName = (await selectedItem
    .locator('[data-test="inventory-item-name"]')
    .innerText()).trim();

  await selectedItem.getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
  await expect(page.locator('.cart_item .inventory_item_name')).toHaveText(itemName);
});

test('Step2: adds an item, removes it, and verifies the cart is empty', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  const selectedItem = page.locator('.inventory_item').first();
  const itemName = (await selectedItem
    .locator('[data-test="inventory-item-name"]')
    .innerText()).trim();

  await selectedItem.getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
  await expect(page.locator('.cart_item .inventory_item_name')).toHaveText(itemName);

  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  const inventoryItem = page
    .locator('.inventory_item')
    .filter({ hasText: itemName });

  await inventoryItem.getByRole('button', { name: 'Remove' }).click();
  await expect(inventoryItem.getByRole('button', { name: /^Add/ })).toContainText('Add');

  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
  await expect(page.locator('.cart_item')).toHaveCount(0);
});