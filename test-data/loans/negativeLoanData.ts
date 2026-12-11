import { CreateLoanRequest } from "../../api/types/LoanTypes"

const NEG_001_missingBorrowerName: CreateLoanRequest[] =[
    {
        borrower_name: "",
        borrower_email: "brendan.myers@example.com",
        borrower_phone: "+61400123456",
        loan_amount: 500000,
        loan_purpose: "home-purchase",
        created_by: "loan-officer"
    }
]