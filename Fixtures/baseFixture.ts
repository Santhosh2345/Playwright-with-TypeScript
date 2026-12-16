import {test as base} from "@playwright/test"
import { LoginPage } from "../Pages/Login-Page"

type Fixtures = {
    loginPage: LoginPage;
}
// Use the created page by the BrowserContext and share it with the test
export const test = base.extend<Fixtures>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page))
    }
})

export {expect} from "@playwright/test"