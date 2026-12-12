import { APIRequestContext, APIResponse } from "@playwright/test"
import { UploadDocumentRequest } from "./types/LoanTypes"

export class DocumentAPI {
    constructor(private readonly apiContext: APIRequestContext){}

    uploadDoc(uploadDoc: UploadDocumentRequest, id: string): Promise<APIResponse> {
        return this.apiContext.post(`loans/${id}/documents`, {
            data: uploadDoc
        });
    }
}