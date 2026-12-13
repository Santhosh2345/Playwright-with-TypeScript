
import path from "node:path";
import { AppraiselRequest, CreateLoanRequest, FundingRequest, LoanDocument, UnderwriterRequest, UploadDocumentRequest, VerifyDocumentRequest } from "../../api/types/LoanTypes";

export const positiveLoanData: CreateLoanRequest[] = [
    {
        borrower_name: "Queen",
        borrower_email: "rock.myers@example.com",
        borrower_phone: "1400123456",
        loan_amount: 100000,
        loan_purpose: "refinance",
        created_by: "loan-officer"
    },
    // {
    //     borrower_name: "John Smith",
    //     borrower_email: "john.smith@example.com",
    //     borrower_phone: "+61400123457",
    //     loan_amount: 1500000,
    //     loan_purpose: "home-purchase",
    //     created_by: "loan-officer"
    // },
    // {
    //     borrower_name: "Sarah Williams",
    //     borrower_email: "sarah.williams@example.com",
    //     borrower_phone: "+61400123458",
    //     loan_amount: 800000,
    //     loan_purpose: "refinance",
    //     created_by: "loan-officer"
    // }
];

//Request struture for document upload
export const uploadDocPosTestDate: UploadDocumentRequest[] = [
    {
        document_type: "bank_statement",
        file_name: "bank_statement_document.pdf",//Server side value hardcoded
        file_path: path.resolve(
            process.cwd(),
            'test-data',
            'ChatbotIssues.txt'
        )//Server side value hardcoded
    },
    {
        document_type: "employment_verification",
        file_name: "employment_verification_document.pdf",//Server side value hardcoded
        file_path: path.resolve(
            process.cwd(),
            'test-data',
            'ChatbotIssues.txt'
        )//Server side value hardcoded
    }
]

//Appraised request test data
export const appraiselReqPosTestData = (loanId: string): AppraiselRequest => ({
    property_value: 20000,
    appraisal_notes: "Reviewed",
    appraiser_id: `appraisel-${loanId}`,
})

//Underwriter request test data
export const underwriterApprovedReqTestData = (loanId: string): UnderwriterRequest => ({
    id: `decision-${loanId}`,
    decision: "approved",
    comments: "All reviewed",
    underwriter_id: "underwriter-001",
})

//Underwriter request test data
export const fundingRequestApprovedTestData = (loanId: string, loanAmount: number): FundingRequest => ({
    fund_manager_id: "fund-manager-001",
    funding_amount: loanAmount,
    funding_notes: "All reviewed"
})