import { test as baseTest } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage';
import { CsvUtils } from '../utilities/CsvUtils';

//Define type for page fixtures
type pageFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
    testData: Record<string, string>[]
}

//extend playwright test for all page classes
export let test = baseTest.extend<pageFixtures>({
    loginPage: async ({ page }, use) => {
        let loginPage: LoginPage = new LoginPage(page);
        await use(loginPage);
    },

    homePage: async ({ page }, use) => {
        let homePage: HomePage = new HomePage(page);
        await use(homePage);
    },

    testData: async ({ }, use) => {
        let testData = CsvUtils.readCsv('src/data/loginData.csv');
        await use(testData);
    }
})

export { expect } from "@playwright/test"