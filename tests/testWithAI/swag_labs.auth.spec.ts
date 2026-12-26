import {test, expect} from "@playwright/test"

const swagUser1AuthPath = "./tests/testWithAI/swagUser1.json"
test("Swag labs user authentication persistant", async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);

    await page.context().storageState({path: swagUser1AuthPath})
    console.log("Swag user authentication cookies are saved")
})