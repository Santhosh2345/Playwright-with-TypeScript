import {test, expect} from "../../Fixtures/baseFixture"
import { LoginPage } from "../../Pages/Login-Page";
import { appendFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const sauceLabsBackpack = "Sauce Labs Backpack"
const testLogPath = join(process.cwd(), "test-results", "locator-test.log");
const istFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "short",
    timeStyle: "medium",
});

mkdirSync(dirname(testLogPath), { recursive: true });

test("Product heading verfication", async({page, loginPage}) => {
    await page.goto("/inventory.html");

    // Instead of creating the const loginPage = new LoginPage(page), configured the ficture base page in baseFicture.spec.ts
    //await loginPage.login("standard_user", "secret_sauce");

    await expect (page).toHaveTitle("Swag Labs");

    const sauceLabsBackpackHeading = page.locator("div[data-test = inventory-item-name]")
    expect (sauceLabsBackpackHeading).toHaveCount(6)
    const lists: string[] = ["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt", "Sauce Labs Fleece Jacket", "Sauce Labs Onesie", "Test.allTheThings() T-Shirt (Red)"]

    // for(const element of await sauceLabsBackpackHeading.all()){
    //     const text = await element.innerText();
    //     console.log(text)
    //     expect(lists).toContain(text)
    // }
    //Better approach
    expect (sauceLabsBackpackHeading).toHaveText(lists)

    await expect (sauceLabsBackpackHeading.first()).toHaveText("Sauce Labs Backpack")

    await page.getByText("Sauce Labs Backpack").isVisible();

    //const backpackCard = page.locator("div[class=inventory_item]").filter()
    const backpackCard = page.locator(".inventory_item").filter({ hasText: "Sauce Labs Backpack" });
    
    const sauceLabsBackpackImage = backpackCard.locator("img")
    await expect (sauceLabsBackpackImage).toBeVisible()

    const backpackAddToCartButton = backpackCard.getByRole('button', {name: "Add to cart"})
    await backpackAddToCartButton.highlight()
    await expect (backpackAddToCartButton).toBeEnabled();

    await backpackAddToCartButton.click();
    
    const backpackRemoveBtn = backpackCard.getByRole('button', {name: "Remove"});
    const cartBadge = page.locator(".shopping_cart_badge");

    await expect.soft(backpackRemoveBtn).toBeVisible()
    await expect.soft(cartBadge).toHaveText("1")

    await cartBadge.click()

    const cartContainer = page.getByRole("main")
    const cartItems = cartContainer.locator(".cart_item")

    const sauceLabsBackpackCartItem = cartItems.filter({"hasText": sauceLabsBackpack})
    
    await expect(sauceLabsBackpackCartItem.locator('a', {hasText: sauceLabsBackpack})).toBeVisible();
});


// test("Verify the username, password field and login button are visible", async ({page}) => {
//     await page.goto("/"); //Defaultly waits for page fully load
//     await expect (page).toHaveTitle("Swag Labs")

//     const loginPage = new LoginPage(page);

//     await expect(loginPage.userNameField).toBeVisible();
//     await expect(loginPage.passwordField).toBeVisible();
//     await expect(loginPage.loginButton).toBeVisible();
// })

test("Create a second test that logs in with the demo credentials and "
    +"verifies successful navigation to the inventory page", async ({page}, testInfo) => {
    const startTime = istFormatter.format(new Date());
    
    try {
        await page.goto('/inventory.html'); 
        await page.waitForLoadState()//Defaultly waits for page fully load
        
        const loginPage = new LoginPage(page);
        //await loginPage.login("standard_user", "secret_sauce");

        await expect (page).toHaveURL("/inventory.html")
    } finally {
        const endTime = istFormatter.format(new Date());
        appendFileSync(
            testLogPath,
            `Test: ${testInfo.title} | Start: ${startTime} | End: ${endTime}\n`
        );
    }
})