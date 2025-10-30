import { Page, Locator } from '@playwright/test'

export class Utils {
    constructor() {
    }

    async getLocatorByTestID(page: Page, testID: string | RegExp | Locator){
        try{
            const locator = typeof testID === 'string' || testID instanceof RegExp ? 
            page.getByTestId(testID) : testID;
            return locator;
        } catch (error) {
            throw new Error(`Failed to get locator by testId: ${error instanceof Error? error.message: String(error)}`)
        }
    }

    async getTextContent(page: Page, testID: string | RegExp | Locator){
        try{
            const locator = await this.getLocatorByTestID(page, testID);
            return locator.textContent();
        } catch (error) {
            throw new Error(`Failed to get text content: ${error instanceof Error? error.message: String(error)}`)
        }
    }

    async fillInputField(page: Page, testID: string | RegExp | Locator, value: string){
        try{
            const locator = await this.getLocatorByTestID(page, testID);
            const inputField = locator.getByRole('textbox');
            await inputField.fill(value);
        } catch (error) {
            throw new Error(`Failed to fill input: ${error instanceof Error? error.message: String(error)}`)
        }
    }

    async clickElement(page: Page, testID: string | RegExp | Locator){
        try{
            const locator = await this.getLocatorByTestID(page, testID);
            await locator.click();
        } catch (error) {
            throw new Error(`Failed to click element: ${error instanceof Error? error.message: String(error)}`)
        }
    }
}