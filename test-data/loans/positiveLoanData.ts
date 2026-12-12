
import path from "node:path";
import { CreateLoanRequest, UploadDocumentRequest } from "../../api/types/LoanTypes";

export const positiveLoanData: CreateLoanRequest[] = [
    {
        borrower_name: "Queen",
        borrower_email: "rock.myers@example.com",
        borrower_phone: "1400123456",
        loan_amount: 500000,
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
