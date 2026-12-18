import {chromium, devices, expect, test} from "@playwright/test"
import { resolve } from "node:dns"
import { get } from "node:http"
import { permission } from "node:process"

test("Popup test", async({page}): Promise<void> => {
    await page.goto("/browser-windows")

    const promisePopup = page.waitForEvent("popup")

    await page.getByRole('button', {name: "New Window",  exact: true}).click()
    const popup = await promisePopup
    await expect(popup).toHaveURL(/\/sample/)
    await expect(popup.getByRole('heading', {name: 'This is a sample page', exact: true, level: 1})).toBeVisible()

    await popup.close()

    const context = page.context()
    const page2 = await context.newPage()
    await page2.goto('/browser-windows')

    const promisePopup2 = page2.waitForEvent("popup")
    await page2.getByRole('button', {name: "New Window",  exact: true}).click()
    ;(await (promisePopup2)).waitForLoadState()

    await context.close()
})

test("Context permission", async({}): Promise<void> => {
    const browser = await chromium.launch({channel: 'chrome'})
    const context = await browser.newContext({
        // viewport: {width: 390, height: 844},
        // isMobile: true,
        // hasTouch: true,
        ...devices['iPhone 11 Pro Max']
    })

    const page = await context.newPage()

    await page.goto("/browser-windows")

    await context.grantPermissions(
        ['geolocation']
    )
    
    context.setGeolocation({latitude : 3.0827, longitude: 80.2707, accuracy: 100})
    
    const coords = await page.evaluate(() => {
        return new Promise<{ latitude: number; longitude: number; accuracy: number }>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition((position) => resolve({
                latitude : position.coords.latitude,
                longitude : position.coords.longitude,
                accuracy: position.coords.accuracy
            }), (error) => reject(error.message)
            )})
        }) 

        console.log(coords)

    await new Promise((resolve) => setTimeout(resolve, 2000))
})