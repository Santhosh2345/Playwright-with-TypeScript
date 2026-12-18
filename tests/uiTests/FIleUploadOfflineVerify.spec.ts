import {expect, Page, test, Response} from "@playwright/test"
import { request } from "node:http"

test("File upload offline verification", async({browser}): Promise<void> => {
    const context = await browser.newContext({
        offline: false
    })

    const page = await context.newPage()

    await page.goto("https://testyard.onrender.com/practice/files")

    await context.setOffline(true)
    console.log('Network went to offline')
    
    const is500 = await clickUploadAndWaitForResponse(page);
    expect(is500).toBe(false)

    await context.setOffline(false)
    console.log('Network back to online')
        
    const is200 = await clickUploadAndWaitForResponse(page);
    expect(is200).toBe(true)
    await expect(page.getByText("Upload successful: 1 file uploaded")).not.toBeVisible();

})

async function clickUploadAndWaitForResponse(page: Page): Promise<boolean> {
        await page.locator('#file-input').setInputFiles('test-data/ChatbotIssues.txt')

        const isUploadResponse  = (response: Response) =>response.url().includes('api/upload') &&
            response.request().method() === 'POST'

        const responsePromise = page.waitForResponse(isUploadResponse, { timeout: 5000 })
        .catch(() => null);

        await page.getByRole('button', {
            name: 'Upload to server'
        }).click();

        try {
            const response = await responsePromise;
            return response?.status() === 201;
        } catch {
            return false;
        }
    }