import { APIRequestContext, APIResponse } from "@playwright/test"
import { UnderwriterRequest } from "./types/LoanTypes"

export class UnderwriterAPI {
    constructor(private readonly apiContext: APIRequestContext){}

    underwriterReq(underwriterReq: UnderwriterRequest, id: string): Promise<APIResponse>{
        return this.apiContext.post(`loans/${id}/underwriting`, {
            data: underwriterReq
        })
    }
}