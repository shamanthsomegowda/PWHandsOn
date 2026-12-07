# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC01_VerifyLoginFunctionality.spec.ts >> user is able to login to app test
- Location: tests\TC01_VerifyLoginFunctionality.spec.ts:15:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Dashboard"
Received: "Login"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - generic [ref=e11]:
      - generic [ref=e17]:
        - generic [ref=e18]:
          - link [ref=e20] [cursor=pointer]:
            - /url: /
            - img "Informatica" [ref=e21]
          - heading [level=2]
          - paragraph [ref=e24] [cursor=pointer]: One login for all things Informatica
        - generic [ref=e29]:
          - main [ref=e31]:
            - generic [ref=e36]:
              - generic [ref=e37]:
                - alert [ref=e38]:
                  - alert [ref=e40]:
                    - generic [ref=e41]: "!"
                    - paragraph [ref=e42]: Unable to sign in
                - generic [ref=e43]:
                  - generic [ref=e44]:
                    - generic: Email
                    - textbox "Email" [ref=e47]: infa2608271324@automationteams.testinator.com
                  - generic [ref=e48]:
                    - generic: Password
                    - textbox "Password" [ref=e51]: infa2608271324@automationteams.testinator.com
              - button "Login" [ref=e53] [cursor=pointer]
          - link "Forgot your password?" [ref=e55] [cursor=pointer]:
            - /url: https://accounts-stage.informatica.com/reset-password.html
        - paragraph [ref=e57]:
          - text: Don't have an account?
          - link "Sign up" [ref=e58] [cursor=pointer]:
            - /url: https://accounts-stage.informatica.com/registration.html
        - paragraph [ref=e59]:
          - text: Informatica will use data provided here in accordance with our
          - link "privacy policy" [ref=e60] [cursor=pointer]:
            - /url: https://www.informatica.com/privacy-policy.html
          - text: . For California consumers, see our California
          - link "privacy notice" [ref=e61] [cursor=pointer]:
            - /url: https://www.informatica.com/legal/california-privacy-notice.html
      - generic [ref=e69]:
        - generic [ref=e74]:
          - paragraph [ref=e75]
          - paragraph [ref=e77]:
            - generic [ref=e78]: "Dreamforce: Power the Agentic Enterprise"
          - paragraph [ref=e80]:
            - generic [ref=e81]: "Join us in San Francisco, September 15–17. Get 20% off with code: DF26DINFAPROG."
        - link "learn more" [ref=e89] [cursor=pointer]:
          - /url: https://salesforce.com/dreamforce/register?utm_source=website&utm_medium=other&utm_campaign=df26_website_demandgen_informatica&d=701ed00001TnfwzAAB
  - contentinfo [ref=e98]:
    - generic [ref=e99]:
      - generic [ref=e100]:
        - link [ref=e102] [cursor=pointer]:
          - /url: https://www.informatica.com/
          - img "Informatica Logo" [ref=e103]
        - list "Social Media Links" [ref=e104]:
          - listitem [ref=e105]:
            - link "Visit facebook" [ref=e106] [cursor=pointer]:
              - /url: https://www.facebook.com/InformaticaLLC
          - listitem [ref=e111]:
            - link "Visit linkedin" [ref=e112] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/informatica/
          - listitem [ref=e117]:
            - link "Visit youtube" [ref=e118] [cursor=pointer]:
              - /url: https://www.youtube.com/channel/UCvXtdT5kAsavz662XL7umvg
          - listitem [ref=e123]:
            - link "Visit instagram" [ref=e124] [cursor=pointer]:
              - /url: https://www.instagram.com/informaticacorp/
      - generic [ref=e131]:
        - list "Company Links" [ref=e132]:
          - listitem [ref=e133]:
            - link "Visit Contact Support" [ref=e134] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/services-and-training/customer-success-services/contact-us.html
              - text: Contact Support
          - listitem [ref=e135]:
            - link "Visit Terms of Use" [ref=e136] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/terms-of-use.html
              - text: Terms Of Use
          - listitem [ref=e137]:
            - link "Visit Trademarks" [ref=e138] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/trademarks.html
              - text: Trademarks
          - listitem [ref=e139]:
            - link "Visit Privacy Policy" [ref=e140] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/privacy-policy.html
              - text: Privacy Policy
          - listitem [ref=e141]:
            - button "Cookie Preferences" [ref=e142] [cursor=pointer]
        - paragraph [ref=e143]: © 2026 Informatica. All Rights Reserved
```

# Test source

```ts
  1  | import { test, expect } from '../src/fixtures/pageFixtures';
  2  | import { CsvUtils } from '../src/utilities/CsvUtils';
  3  | 
  4  | test.beforeEach(async ({ loginPage }) => {
  5  |     await loginPage.goToLoginPage("login.html");
  6  | });
  7  | 
  8  | test('login page title test', async ({ loginPage }) => {
  9  |     const pageTitle = await loginPage.getPageTitle();
  10 |     console.log('login page title', pageTitle);
  11 |     expect(pageTitle).toBe('Login');
  12 | });
  13 | 
  14 | 
  15 | test('user is able to login to app test', async ({ loginPage, homePage }) => {
  16 |     await loginPage.doLogin(process.env.USERNAME_AEM!, process.env.PASSWORD_AEM!);
> 17 |     expect.soft(await homePage.getPageTitle()).toBe('Dashboard');
     |                                                ^ Error: expect(received).toBe(expected) // Object.is equality
  18 | });
  19 | 
  20 | 
  21 | /* //DD_1. sequence mode -- only 1 test is running with test data one by one using testData from fixture
  22 | test('login to app using wrong credentials with Data driven test', async ({ loginPage, testData }) => {
  23 |     for (let row of testData) {
  24 |         await loginPage.doLogin(row.username, row.password);
  25 |         expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
  26 |     }
  27 | });
  28 | 
  29 | 
  30 | //DD_2: without fixtures, parallel mode. read csv data directly and loop the test method row wise...
  31 | let testData = CsvUtils.readCsv('src/data/loginData.csv');
  32 | for (let row of testData) {
  33 |     test.skip(`invalid login test with - ${row.username} - ${row.password}`, async ({ loginPage }) => {
  34 |         await loginPage.doLogin(row.username, row.password);
  35 |         expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
  36 |     }); 
  37 | };*/
```