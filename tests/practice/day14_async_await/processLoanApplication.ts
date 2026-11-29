type LoanStatus = "Approved" | "Pending" | "Rejected";

interface LoanSubmittionField{
    readonly id: string;
    loanNumber: string | number;
    cibilScore: number;
    borrowerName: string;
    coBorrowerName?: string;
    loanStatus: LoanStatus    
}

const loanDetails: LoanSubmittionField [] = [{
    id: "FC1245",
    loanNumber: 1245781245,
    cibilScore: 700,
    borrowerName: "John",
    loanStatus: "Pending"
}]

const loanSumbit = (url: string):boolean => {
    if(url && url.toLowerCase().includes("qa")){
        console.log("Loan Submitted")
        return true;
    }else{
        return false;
    }
}

const apiResponse = (loanSubmitStatus: boolean): Promise<string> => {
    return new Promise((resolve, reject) => {
        if(loanSubmitStatus){
            for(const loanDetail of loanDetails){
                if(loanDetail["loanStatus"] === "Pending" || loanDetail["loanStatus"] === "Approved"){
                    resolve(`Application status: ${loanDetail["loanStatus"]}`)
                }else{
                    reject(new Error("Loan application not found"));
                    return;
                }}
        }else{
            reject("Loan not submitted due to invalid url");
            return;
        }
    })
}

async function processLoanApplication(url: string) {
    const loanSubmitStatus = loanSumbit(url);
    try{
        const apiResponseStatus = await apiResponse(loanSubmitStatus)
        console.log(apiResponseStatus)
    }catch(error){
        console.log("Error in getting API response")
    }
}

processLoanApplication("https://www.getToLearn/qa/loansubmission")