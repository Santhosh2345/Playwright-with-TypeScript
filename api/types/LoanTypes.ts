export interface CreateLoanRequest {
    borrower_name: string;
    borrower_email: string;
    borrower_phone: string;
    loan_amount: number;
    loan_purpose: string;
    created_by: string;
}

export interface DocumentVerificationDetails {
    timestamp: string;
    verified_by: string;
}

export interface LoanDocument {
    id: string;
    document_type: string;
    file_name: string;
    file_path: string;
    verification_status: string;
    verification_details: DocumentVerificationDetails | null;
    uploaded_at: string;
    verified_at: string | null;
}

export interface CreateLoanResponse {
    id: string;
}
export interface LoanListResponse {
    id: string;
    borrower_name: string;
    borrower_email: string;
    borrower_phone: string;
    loan_amount: number;
    loan_purpose: string;
    created_by: string;
    created_at: string;
    updated_at: string;
    status: string;
    next_step: string;
    workflow_id: string;
    credit_score: number | null;
    appraisal: unknown | null;
    underwriting_decision: unknown | null;
    documents: LoanDocument[];
}

interface LoanApplication {
    id: string;
    borrower_name: string;
    borrower_email: string;
    borrower_phone: string;
    loan_amount: number;
    loan_purpose: string;
    status: string;
    next_step: string;
    created_by: string;
    created_at: string;
    updated_at: string;
    workflow_id: string;
}

interface LoanDetailsResponse {
    loan_application: LoanApplication;
    documents: LoanDocument[];
    appraisal: unknown | null;
    credit_score: number | null;
    underwriting_decision: unknown | null;
    status: string;
    next_step: string;
}