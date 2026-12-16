import { test, chromium } from "@playwright/test"
import { resolve } from "node:dns"

test("cart item verification", async(): Promise<void> => {
    const browser = await chromium.launch()

    const context = await browser.newContext()

    const page = await context.newPage()

    await page.goto("/inventory")

    const page2 = await context.newPage();

    const pages = context.pages()

    await page2.goto("/inventory")

    console.log(pages.length)

    await page.close()

    await new Promise(resolve => setTimeout(resolve, 2000))

    await page2.close()

})