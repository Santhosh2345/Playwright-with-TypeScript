import {Locator, Page} from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  private readonly userNameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameField = this.page.getByPlaceholder('Username');
    this.passwordField = this.page.getByPlaceholder('Password');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
  }

    async login(userName: string, password: string): Promise<void>{
        await this.userNameField.fill(userName);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}