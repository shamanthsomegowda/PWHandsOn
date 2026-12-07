import type { Locator, Page } from "@playwright/test";
import { BasePage } from "../pages/BasePage.js";


export class LoginPage extends BasePage {

    //private Locators: 
    private readonly emailID: Locator;
    private readonly password: Locator;
    private readonly loginBtn: Locator;


    //const... of the class: init the locators
    constructor(page: Page) {
        super(page);
        this.emailID = page.getByPlaceholder('Email');
        this.password = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
    };

    //public page actions(methods)/behaviour
    async goToLoginPage(path:string): Promise<void> {
        await this.page.goto(`${path}`);
    }

    async getLoginPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async doLogin(emailID: string, password: string): Promise<void> {
        await this.emailID.fill(emailID);
        await this.password.fill(emailID);
        await this.loginBtn.click();
    }

}



