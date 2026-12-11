import { Locator, Page } from "@playwright/test";

export class UnderwriterPage{
    constructor(private readonly page: Page){}

    get underwriterDashboard(): Locator{
        return this.page.locator("#underwriter-view")
    }
}