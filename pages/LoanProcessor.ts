import { Locator, Page } from "@playwright/test";

export class LoanProcessorPage{
    constructor(private readonly page: Page){}

    get loanProcessorDashboard(): Locator{
        return this.page.locator("#loan-processor-view")
    }
}