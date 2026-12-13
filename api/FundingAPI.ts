import { APIRequestContext, APIResponse } from "@playwright/test"
import { FundingRequest } from "./types/LoanTypes"

export class FundingAPI {
    constructor(private readonly apiContext: APIRequestContext){}

    fundingRequest(fundingRequest: FundingRequest, id: string): Promise<APIResponse>{
        return this.apiContext.post(`loans/${id}/funding`, {
            data: fundingRequest
        })
    }
}