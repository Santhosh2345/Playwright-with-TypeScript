import {test as base} from "@playwright/test"
import { RoleSelector } from "../pages/common/Roleselector"
import { CustomerPage } from "../pages/cutomer-page/CustomerPage"
import { LoanOfficerPage } from "../pages/LoanOfficer"
import { AppraiserPage } from "../pages/Appraiser"
import { LoanProcessorPage } from "../pages/LoanProcessor"
import { UnderwriterPage } from "../pages/Underwriter"
import { FundManagerPage } from "../pages/FundManager"

type Fixtures = {
    roleSelector: RoleSelector;
    loanOfficerPage: LoanOfficerPage;
    customerPage: CustomerPage;
    appraiserPage: AppraiserPage;
    loanProcessorPage: LoanProcessorPage;
    underwriterPage: UnderwriterPage;
    fundManagerPage: FundManagerPage;
}
// Use the created page by the BrowserContext and share it with the test
export const test = base.extend<Fixtures>({
   roleSelector: async ({page}, use) => {
        await use(new RoleSelector(page))
    },
    customerPage: async({page}, use) => {
        await use(new CustomerPage(page))
    },
    loanOfficerPage: async({page}, use) => {
        await use(new LoanOfficerPage(page))
    },
    appraiserPage: async({page}, use) => {
        await use(new AppraiserPage(page))
    },
    loanProcessorPage: async({page}, use) => {
        await use(new LoanProcessorPage(page))
    },
    underwriterPage: async({page}, use) => {
        await use(new UnderwriterPage(page))
    },
    fundManagerPage: async({page}, use) => {
        await use(new FundManagerPage(page))
    }
})

export {expect} from "@playwright/test"