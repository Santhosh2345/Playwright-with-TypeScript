import { errors, Locator, Page } from "@playwright/test"

export class RoleSelector{
    readonly page: Page;
    readonly currentRole: Locator;
    readonly roleDropDown: Locator;

    constructor(page: Page){
        this.page = page;
        this.currentRole = this.page.getByLabel("Current Role:")
        this.roleDropDown = this.page.locator("#roleSelect")
    }

    async getSelectedRoleValue(): Promise<string>{
        return this.roleDropDown.inputValue()
    }   

    async getSelectedRoleText(): Promise<string>{
        const selectedText = await this.roleDropDown.locator('option:checked').textContent()
        return selectedText?.trim() ?? ''
    }

    getSelectedRoleOption(): Locator{
        return this.roleDropDown.locator('option:checked')
    }

    async selectRole(role: string): Promise<void>{
        await this.roleDropDown.selectOption(role)
    }
}