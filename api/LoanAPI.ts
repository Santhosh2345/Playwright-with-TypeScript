import { APIRequestContext, APIResponse } from "@playwright/test"
import { CreateLoanRequest } from "./types/LoanTypes"

export class LoanAPI {
    constructor(private readonly apiContext: APIRequestContext){}

    createLoan(createLoanRequest: CreateLoanRequest): Promise<APIResponse> {
        return this.apiContext.post("loans", {
            data: createLoanRequest
        });
    }

    getLoanById(id: string): Promise<APIResponse>{
        return this.apiContext.get(`loans/${id}`);
    }

}