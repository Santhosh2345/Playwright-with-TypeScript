import {test, expect} from "./baseFixture.spec"

test("Product heading verfication", async({page, loginPage}) => {
    await page.goto("/");

    // Instead of creating the const loginPage = new LoginPage(page), configured the ficture base page in baseFicture.spec.ts
    await loginPage.login("standard_user", "secret_sauce");

    await expect (page).toHaveTitle("Swag Labs");

    const sauceLabsBackpackHeading = page.locator("div[data-test = inventory-item-name]")
    expect (sauceLabsBackpackHeading).toHaveCount(6)
    const lists: string[] = ["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt", "Sauce Labs Fleece Jacket", "Sauce Labs Onesie", "Test.allTheThings() T-Shirt (Red)"]

    for(const element of await sauceLabsBackpackHeading.all()){
        const text = await element.innerText();
        console.log(text)
        expect(lists).toContain(text)
    }

    await expect (sauceLabsBackpackHeading.first()).toHaveText("Sauce Labs Backpack")

    await page.getByText("Sauce Labs Backpack").isVisible();

    const itemCard = page.locator("div[class=inventory_item]").filter();
    
    const sauceLabsBackpackImage = itemCard.first().getByAltText("Sauce Labs Backpack")
    await expect (sauceLabsBackpackImage).toBeVisible()

    const backpackAddToCartButton = itemCard.getByRole('button', {name: "Add to cart"}).first()
    await expect (backpackAddToCartButton).toBeEnabled();

    try{
        await backpackAddToCartButton.click();
    }catch(error){
        console.log(error)
    }

    await page.waitForTimeout(2000)
});