import { test, expect } from '../src/fixtures/pageFixtures';
import { CsvUtils } from '../src/utilities/CsvUtils';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage("login.html");
});

test('login page title test', async ({ loginPage }) => {
    const pageTitle = await loginPage.getPageTitle();
    console.log('login page title', pageTitle);
    expect(pageTitle).toBe('Login');
});


test('user is able to login to app test', async ({ loginPage, homePage }) => {
    await loginPage.doLogin(process.env.USERNAME_AEM!, process.env.PASSWORD_AEM!);
    expect.soft(await homePage.getPageTitle()).toBe('Dashboard');
});


/* //DD_1. sequence mode -- only 1 test is running with test data one by one using testData from fixture
test('login to app using wrong credentials with Data driven test', async ({ loginPage, testData }) => {
    for (let row of testData) {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }
});


//DD_2: without fixtures, parallel mode. read csv data directly and loop the test method row wise...
let testData = CsvUtils.readCsv('src/data/loginData.csv');
for (let row of testData) {
    test.skip(`invalid login test with - ${row.username} - ${row.password}`, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }); 
};*/