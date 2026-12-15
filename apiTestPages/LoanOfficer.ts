import { Locator, Page } from "@playwright/test";

export class LoanOfficerPage{
    constructor(private readonly page: Page){}

    get loanOfficerDashboard(): Locator{
        return this.page.locator("#loan-officer-view")
    }
}