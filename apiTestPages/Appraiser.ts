import { Locator, Page } from "@playwright/test";

export class AppraiserPage{
    constructor(private readonly page: Page){}

    get appraiserDashBoard(): Locator{
        return this.page.locator("#appraiser-view")
    }
}