import { errors, Locator, Page } from "@playwright/test"

export class CustomerPage{
    
    constructor(private readonly page: Page){}

    get customerView(): Locator{
        return this.page.locator("#customer-view")
    }
    
}