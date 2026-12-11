
import { CreateLoanRequest } from "../../api/types/LoanTypes";

export const positiveLoanData: CreateLoanRequest[] = [
    {
        borrower_name: "Rock",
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
