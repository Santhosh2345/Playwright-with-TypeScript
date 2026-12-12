import {expect, test} from "../../../fixtures/testFixtures"
import { LoanDetailsResponse, LoanDocument } from "../../../api/types/LoanTypes"
import { positiveLoanData, uploadDocPosTestDate } from "../../../test-data/loans/positiveLoanData"

//Test to verify the created loan details response
test("Loan application response verify", async({loanAPI, loan}) => {
    const loanDetailResponse = await loanAPI.getLoanById(loan.loanId)
    const loanDetailResBody: LoanDetailsResponse = await loanDetailResponse.json()

    //Verify the specific loan details
    expect(loanDetailResBody.loan_application.borrower_email).toBe(loan.borrowerEmail)
    expect(loanDetailResBody.loan_application.borrower_name).toBe(loan.borrowerName)
    expect(loanDetailResBody.loan_application.created_by).toBe(positiveLoanData[0].created_by)
    expect(loanDetailResBody.loan_application.status).toBe('processing')
    expect(loanDetailResBody.next_step).toBe('Waiting for customer documents: 2 more required')
    expect(loanDetailResBody.documents).toHaveLength(0)
})

//Test to upload document by customer for verification
test("Upload required number of documents", async({loanAPI, loan, docAPI}) => {
    let uploadDocId: string[] = [];

    for(let i=0; i < uploadDocPosTestDate.length; i++){
        //Verify whether the customer is able to upload required number of documents
        const uploadDocRes = await docAPI.uploadDoc(uploadDocPosTestDate[i], loan.loanId)
        //Post request verification
        expect(uploadDocRes.status()).toBe(201)
        const uploadDocResDetails: LoanDocument = await uploadDocRes.json()
        expect(uploadDocResDetails.id).toBeTruthy();
        uploadDocId.push(uploadDocResDetails.id)

        //Getting loan level response
        const loanDetailResponse = await loanAPI.getLoanById(loan.loanId)
        const loanDetailResBody: LoanDetailsResponse = await loanDetailResponse.json()

        const loanDocRes = loanDetailResBody.documents.find((docId) => docId.id === uploadDocId[i])
        console.log(loanDocRes?.document_type)
        //Verify the uploaded document details
        expect(loanDocRes?.document_type).toBe(uploadDocPosTestDate[i].document_type)
        expect(loanDocRes?.file_name).toBe(uploadDocPosTestDate[i].file_name)
    }
})