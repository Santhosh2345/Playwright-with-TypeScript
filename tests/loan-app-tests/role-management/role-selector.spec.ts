import {test, expect} from "../../../fixtures/testFixtures"

test("Role selector verification", async({page, roleSelector}) => {
    await page.goto("/")

    expect(page.url()).toContain("8082")

    await new Promise((resolve) => setTimeout(resolve, 2000))

    //Verify the inital selected option in the role drop down
    await expect (roleSelector.getSelectedRoleOption()).toHaveText("Loan Officer")

    await roleSelector.selectRole("customer")

    expect(roleSelector.getSelectedRoleOption()).toHaveText("Customer")
})