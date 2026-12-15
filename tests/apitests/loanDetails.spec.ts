import { test, expect } from "../../APITestFixtures/apiTestFixtures"
import { positiveLoanData } from "../../test-data/loans/positiveLoanData"
import { CreateLoanResponse, LoanDetailsResponse } from "../../api/types/LoanTypes"

test("Loan creation, status verification and id extract", async({loanAPI}) => {
    //Sending request
    const response = await loanAPI.createLoan(positiveLoanData[0])

    console.log(response.url())
    expect(response.status()).toBe(201)
    expect(response.statusText()).toBe('Created')

    //Getting response body
    const responseBody: CreateLoanResponse = await response.json()

    expect(responseBody.id).toBeTruthy();
    const loanId = responseBody.id;

    //Getting response using loanid
    const getLoanByIdResponse = await loanAPI.getLoanById(loanId)

    console.log(`${loanId}: ${getLoanByIdResponse}`)
    expect(getLoanByIdResponse.status()).toBe(200)
    expect(getLoanByIdResponse.statusText()).toBe('OK')

    //Getting the loan detail response using loanId
    const loanDetails: LoanDetailsResponse = await getLoanByIdResponse.json()

    //Field and value verification
    expect(loanDetails.loan_application.id).toBe(loanId)
    expect(loanDetails.loan_application.borrower_name).toBe(positiveLoanData[0].borrower_name)
    expect(loanDetails.loan_application.borrower_email).toBe(positiveLoanData[0].borrower_email)
    expect(loanDetails.loan_application.borrower_phone).toBe(positiveLoanData[0].borrower_phone)
    expect(loanDetails.loan_application.loan_amount).toBe(positiveLoanData[0].loan_amount)
    expect(loanDetails.loan_application.loan_purpose).toBe(positiveLoanData[0].loan_purpose)
    expect(loanDetails.loan_application.created_by).toBe(positiveLoanData[0].created_by)
    expect(loanDetails.loan_application.status).toBe('processing')
    expect(loanDetails.loan_application.created_by).toBe(positiveLoanData[0].created_by)
    expect(loanDetails.next_step).toBe('Waiting for customer documents: 2 more required')
    expect(loanDetails.documents).toHaveLength(0)
})