const promiseReturn = (status: boolean): Promise<string> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {if(status){
            resolve("Test Execution Completed")
        }else{
            reject(new Error("Error in test execution"))
        }}, 2000)
    })
}

//Getting the promise value using then and catch
promiseReturn(true).then((result) => console.log(result))
.catch((error) => console.log(error))

//Getting the promise value using await
async function promiseValueReturnUsingAwait(status: boolean): Promise<string | undefined>{
    try{
        const gettingPromiseValue = await promiseReturn(status);
        console.log(gettingPromiseValue)
        return gettingPromiseValue
    }catch(error){
        console.log("Promise return failed")
        return undefined
    }
}
promiseValueReturnUsingAwait(false)