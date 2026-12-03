import {test, expect, Locator, Page} from "@playwright/test";

export class LoginPage{

    readonly userNameField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;

    constructor(page: Page){
        this.userNameField = page.getByPlaceholder('Username');
        this.passwordField = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name: 'Login'})
    }

    async login(userName: string, password: string): Promise<void>{
        await this.userNameField.fill(userName);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}

test("Verify the username, password field and login button are visible", async ({page}) => {
    await page.goto("/"); //Defaultly waits for page fully load
    await expect (page).toHaveTitle("Swag Labs")

    const loginPage = new LoginPage(page);

    await expect(loginPage.userNameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
})

test("Create a second test that logs in with the demo credentials and "
    +"verifies successful navigation to the inventory page", async ({page}) => {
    await page.goto(""); //Defaultly waits for page fully load
    
    const loginPage = new LoginPage(page);
    await loginPage.login("standard_user", "secret_sauce");

    await expect (page).toHaveURL("/inventory.html")
})