import {test as base} from "@playwright/test"
import { RoleSelector } from "../pages/common/Roleselector"

type Fixtures = {
    roleSelector: RoleSelector
}
// Use the created page by the BrowserContext and share it with the test
export const test = base.extend<Fixtures>({
   roleSelector : async ({page}, use) => {
        await use(new RoleSelector(page))
    }
})

export {expect} from "@playwright/test"