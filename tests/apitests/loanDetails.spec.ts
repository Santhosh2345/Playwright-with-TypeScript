import { test, expect } from "../../fixtures/testFixtures"
import { positiveLoanData } from "../../test-data/loans/positiveLoanData"
import { CreateLoanResponse } from "../../api/types/LoanTypes"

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
}) 