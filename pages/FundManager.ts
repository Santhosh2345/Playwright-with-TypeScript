import { Locator, Page } from "@playwright/test";

export class FundManagerPage{
    constructor(private readonly page: Page){}

    get fundManagerDashboard(): Locator{
        return this.page.locator("#fund-manager-view")
    }
}