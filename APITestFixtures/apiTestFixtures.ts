import {test as base, APIRequestContext, request, expect} from "@playwright/test"
import { RoleSelector } from "../apiTestPages/common/Roleselector"
import { CustomerPage } from "../apiTestPages/cutomer-page/CustomerPage"
import { LoanOfficerPage } from "../apiTestPages/LoanOfficer"
import { AppraiserPage } from "../apiTestPages/Appraiser"
import { LoanProcessorPage } from "../apiTestPages/LoanProcessor"
import { UnderwriterPage } from "../apiTestPages/Underwriter"
import { FundManagerPage } from "../apiTestPages/FundManager"
import { API_CONFIG } from "../api/apiConfig"
import { LoanAPI } from "../api/LoanAPI"
import { DocumentAPI } from "../api/DocumentAPI"
import { CreateLoanResponse, LoanTestContext } from "../api/types/LoanTypes"
import { positiveLoanData } from "../test-data/loans/positiveLoanData"
import { AppraiselAPI } from "../api/AppraiselAPI"
import { UnderwriterAPI } from "../api/UnderwriterAPI"
import { FundingAPI } from "../api/FundingAPI"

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
    docAPI: DocumentAPI;
    loan: LoanTestContext;
    createLoanResponse: CreateLoanResponse;
    appraiselAPI: AppraiselAPI;
    underwriterAPI: UnderwriterAPI;
    fundingAPI: FundingAPI;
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
    docAPI: async({apiContext}, use) => {
        await use(new DocumentAPI(apiContext))
    },
    loanAPI: async({apiContext},use) => {
        await use(new LoanAPI(apiContext))
    },
    loan: async({loanAPI}, use) => {
        const response = await loanAPI.createLoan(positiveLoanData[0])
        const responseBody: CreateLoanResponse = await response.json()
        expect(response.status()).toBe(201)
        expect(responseBody.id).toBeTruthy();
        const value: LoanTestContext = {
            loanId: responseBody.id,
            loanAmount: positiveLoanData[0].loan_amount,
            borrowerName: positiveLoanData[0].borrower_name,
            borrowerEmail: positiveLoanData[0].borrower_email
        }
        await use(value)
    },
    appraiselAPI: async({apiContext}, use) => {
        await use(new AppraiselAPI(apiContext))
    },
    underwriterAPI: async({apiContext}, use) => {
        await use(new UnderwriterAPI(apiContext))
    },
    fundingAPI: async ({apiContext}, use) => {
        await use(new FundingAPI(apiContext))
    }
})

export {expect} from "@playwright/test"