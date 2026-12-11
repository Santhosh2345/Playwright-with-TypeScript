import {test as base, APIRequestContext, request} from "@playwright/test"
import { RoleSelector } from "../pages/common/Roleselector"
import { CustomerPage } from "../pages/cutomer-page/CustomerPage"
import { LoanOfficerPage } from "../pages/LoanOfficer"
import { AppraiserPage } from "../pages/Appraiser"
import { LoanProcessorPage } from "../pages/LoanProcessor"
import { UnderwriterPage } from "../pages/Underwriter"
import { FundManagerPage } from "../pages/FundManager"
import { API_CONFIG } from "../api/apiConfig"
import { LoanAPI } from "../api/LoanAPI"

type Fixtures = {
    roleSelector: RoleSelector;
    loanOfficerPage: LoanOfficerPage;
    customerPage: CustomerPage;
    appraiserPage: AppraiserPage;
    loanProcessorPage: LoanProcessorPage;
    underwriterPage: UnderwriterPage;
    fundManagerPage: FundManagerPage;
    apiContext: APIRequestContext;
    loanAPI: LoanAPI;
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
    },
    apiContext: async({}, use) => {
        // 1. Setup: Create an isolated API request context
        const apiContext = await request.newContext(API_CONFIG)

        // 2. Provide the context to your test
        await use(apiContext)

        // 3. Teardown: Dispose of the context after the test completes
        await apiContext.dispose()
    },
    loanAPI: async({apiContext},use) => {
        await use(new LoanAPI(apiContext))
    }
})

export {expect} from "@playwright/test"