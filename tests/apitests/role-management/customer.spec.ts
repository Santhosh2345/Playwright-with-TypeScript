import {test, expect} from "../../../Fixtures/apiTestFixtures"

test("Customer page test", async({page, roleSelector, customerPage}) => {
    page.goto("/")

    await roleSelector.selectRole("customer")
    await expect(roleSelector.getSelectedRoleOption()).toHaveText("Customer")
    await expect.soft(customerPage.customerView).toBeVisible()

    await new Promise((resolve) => setTimeout(resolve, 3000))
})