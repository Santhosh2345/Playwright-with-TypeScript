import {expect, test} from "../../../APITestFixtures/apiTestFixtures"
import { AppraiselRequest, ApprovedUnderwriterResponse, CompleteAppraisalResponse, FundingResponse, LoanDetailsResponse, LoanDocument, VerifyDocumentResponse } from "../../../api/types/LoanTypes"
import { positiveLoanData, uploadDocPosTestDate, appraiselReqPosTestData, underwriterApprovedReqTestData, fundingRequestApprovedTestData } from "../../../test-data/loans/positiveLoanData"
import { UnderwriterAPI } from "../../../api/UnderwriterAPI"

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
test("Upload required number of documents", async({loanAPI, loan, docAPI, appraiselAPI: appraisalAPI, underwriterAPI, fundingAPI}) => {
    let uploadDocId: string[] = [];

    await test.step('Upload Document and Verification', async() => {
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

        //Document Verification process by Loan Processer
        const docVerifyRes = await docAPI.verifyDoc(loan.loanId, uploadDocId[i])
        const docVerifyResBody: VerifyDocumentResponse = await docVerifyRes.json()

        expect(docVerifyResBody.message).toBe('Document verification processed')
        }
    })
    
    await test.step('Appraisel Request and Response Verification', async() => {
        //Appraisel Request and Response Verification
        const appraisalRes = await appraisalAPI.appraisalReq(appraiselReqPosTestData(loan.loanId), loan.loanId)
        const appraisalResBody: CompleteAppraisalResponse = await appraisalRes.json()
        
        expect(appraisalResBody.id).toBe(`appraisal-${loan.loanId}`)
        expect(appraisalResBody.status).toBe('completed')
    })

    await test.step('Underwriter Request and Response Verification', async() => {
        //Underwriter Request and Response Verification
        const underwriterApprovedTestData = underwriterApprovedReqTestData(loan.loanId)
        const underwriterRes = await underwriterAPI.underwriterReq(underwriterApprovedTestData, loan.loanId)
        const underwriterResBody:ApprovedUnderwriterResponse = await underwriterRes.json();

        expect(underwriterResBody.id).toBe(underwriterApprovedTestData.id)
        expect(underwriterResBody.decision).toBe(underwriterApprovedTestData.decision)
    })

    await test.step('Funding Request and Response Verification', async() => {
        //Funding Request and Response Verification
        const fundingRes = await fundingAPI.fundingRequest(fundingRequestApprovedTestData(loan.loanId, loan.loanAmount), loan.loanId)
        const fundingResBody: FundingResponse = await fundingRes.json();

        expect(fundingResBody.message).toBe("Funding processed successfully")

        await expect.poll(async() => {
            const loanDetailResponse = await loanAPI.getLoanById(loan.loanId)
            const loanDetailResBody: LoanDetailsResponse = await loanDetailResponse.json()

            console.log(loanDetailResBody.loan_application.id)
            console.log(loanDetailResBody.status)

            return loanDetailResBody.status
        },
        {
            timeout: 30000,
            intervals: [500, 1000, 2000, 3000]
        }).toBe("funded")
    })
})