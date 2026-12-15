import {test, expect} from "../../../APITestFixtures/apiTestFixtures"

test("Role selector and dashboard verification", async({page, roleSelector, customerPage, loanOfficerPage, loanProcessorPage, appraiserPage, underwriterPage, fundManagerPage}) => {
    await page.goto("/")

    expect(page.url()).toContain("8082")

    await new Promise((resolve) => setTimeout(resolve, 2000))

    //Verify the inital selected option in the role drop down
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Loan Officer")
    expect(await roleSelector.getSelectedRoleValue()).toBe("loan-officer")
    await expect.soft(loanOfficerPage.loanOfficerDashboard).toBeVisible()

    await roleSelector.selectRole("customer")
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Customer")
    await expect.soft(customerPage.customerView).toBeVisible()

    await roleSelector.selectRole("loan-processor")
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Loan Processor")
    await expect.soft(loanProcessorPage.loanProcessorDashboard).toBeVisible()

    await roleSelector.selectRole("appraiser")
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Appraiser")
    await expect.soft(appraiserPage.appraiserDashBoard).toBeVisible()

    await roleSelector.selectRole("underwriter")
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Underwriter")
    await expect.soft(underwriterPage.underwriterDashboard).toBeVisible()

    await roleSelector.selectRole("fund-manager")
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Fund Manager")
    await expect.soft(fundManagerPage.fundManagerDashboard).toBeVisible()
})