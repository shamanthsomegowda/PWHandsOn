import type { Page } from "@playwright/test";

export class BasePage {

    protected readonly page: Page;

    //common locators across all pages:


    constructor(page: Page) {
        this.page = page;
    }

    //common locators/functionalities/actions
   

    //page level generic methods:
    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    getCurrentTitle(): string {
        return this.page.url();
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('load');
    }

    async takeScreenshot(name: string) {
        return await this.page.screenshot({
            fullPage: true,
            path: `reports/screenshot/${name}.png`
        });
    }


}