//For common
export interface LoanTestContext {
    loanId: string;
    loanAmount: number;
    borrowerName: string;
    borrowerEmail: string;
}

//Loan request json structure
export interface CreateLoanRequest {
    borrower_name: string;
    borrower_email: string;
    borrower_phone: string;
    loan_amount: number;
    loan_purpose: string;
    created_by: string;
}

//Upload document
export interface UploadDocumentRequest{
    document_type: string;
    file_name: string;
    file_path: string;
}

//Verify document request structure
export interface VerifyDocumentRequest {
    document_id: string;
    verification_status: string;
    verification_details?: DocumentVerificationDetails | null;
}

//Document verification response properties
export interface VerifyDocumentResponse {
    message: string
}

//Document response structure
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

//All loan response structure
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

//Response structure of loan detail filter by loan id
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

export interface LoanDetailsResponse {
    loan_application: LoanApplication;
    documents: LoanDocument[];
    appraisal: unknown | null;
    credit_score: number | null;
    underwriting_decision: unknown | null;
    status: string;
    next_step: string;
}

//Appraisel Request property
export interface AppraiselRequest{
    property_value: number;
    appraisal_notes?: string;
    appraiser_id: string; 
}

//Complete Appraisel Response
export interface CompleteAppraisalResponse {
    id: string;
    property_value: number;
    appraisal_notes: string;
    appraiser_id: string;
    created_at: string;
    completed_at: string;
    status: string;
}

//Underwriter Request property
export interface UnderwriterRequest{
    id: string;
    decision: string;
    comments?: string; 
    underwriter_id: string
}

//Underwriter Response peroperty
export interface ApprovedUnderwriterResponse{
    comments: string;
    decision: string;
    decision_date: string;
    id: string;
    underwriter_id: string;
}

//Fund Manager Request property
export interface FundingRequest{
    fund_manager_id: string;
    funding_amount: number;
    funding_notes: string;
}

//Fund Manager Response property
export interface FundingResponse{
    message: string;
}