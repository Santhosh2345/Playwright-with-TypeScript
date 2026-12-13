import { APIRequestContext, APIResponse } from "@playwright/test"
import { UploadDocumentRequest, VerifyDocumentRequest } from "./types/LoanTypes"

export class DocumentAPI {
    constructor(private readonly apiContext: APIRequestContext){}

    uploadDoc(uploadDoc: UploadDocumentRequest, id: string): Promise<APIResponse> {
        return this.apiContext.post(`loans/${id}/documents`, {
            data: uploadDoc
        });
    }

    
    verifyDoc(id:string, docId: string): Promise<APIResponse>{
        return this.apiContext.post(`loans/${id}/verify-documents`, {
            data: {
                document_id: docId,
                verification_status: 'verified'
            }satisfies VerifyDocumentRequest
        })
    } 
}