import { APIRequestContext, APIResponse } from "@playwright/test"
import { AppraiselRequest } from "./types/LoanTypes"

export class AppraiselAPI {
    constructor(private readonly apiContext: APIRequestContext){}

    appraisalReq(appriaselReuq: AppraiselRequest, id: string): Promise<APIResponse>{
        return this.apiContext.post(`loans/${id}/appraisal`, {
            data: appriaselReuq
        })
    }
}