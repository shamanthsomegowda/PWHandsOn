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

Expected: "My Account"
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
                - alert
                - generic [ref=e38]:
                  - generic [ref=e39]:
                    - generic: Email
                    - generic [ref=e40]:
                      - generic:
                        - textbox "Email": infa2608271324@automationteams.testinator.com
                  - generic [ref=e41]:
                    - generic: Password
                    - generic [ref=e42]:
                      - generic:
                        - textbox "Password": infa2608271324@automationteams.testinator.com
              - button "Login" [disabled] [ref=e44] [cursor=pointer]
          - link "Forgot your password?" [ref=e46] [cursor=pointer]:
            - /url: https://accounts-stage.informatica.com/reset-password.html
        - paragraph [ref=e48]:
          - text: Don't have an account?
          - link "Sign up" [ref=e49] [cursor=pointer]:
            - /url: https://accounts-stage.informatica.com/registration.html
        - paragraph [ref=e50]:
          - text: Informatica will use data provided here in accordance with our
          - link "privacy policy" [ref=e51] [cursor=pointer]:
            - /url: https://www.informatica.com/privacy-policy.html
          - text: . For California consumers, see our California
          - link "privacy notice" [ref=e52] [cursor=pointer]:
            - /url: https://www.informatica.com/legal/california-privacy-notice.html
      - generic [ref=e60]:
        - generic [ref=e65]:
          - paragraph [ref=e66]
          - paragraph [ref=e68]:
            - generic [ref=e69]: "Dreamforce: Power the Agentic Enterprise"
          - paragraph [ref=e71]:
            - generic [ref=e72]: "Join us in San Francisco, September 15–17. Get 20% off with code: DF26DINFAPROG."
        - link "learn more" [ref=e80] [cursor=pointer]:
          - /url: https://salesforce.com/dreamforce/register?utm_source=website&utm_medium=other&utm_campaign=df26_website_demandgen_informatica&d=701ed00001TnfwzAAB
  - contentinfo [ref=e89]:
    - generic [ref=e90]:
      - generic [ref=e91]:
        - link [ref=e93] [cursor=pointer]:
          - /url: https://www.informatica.com/
          - img "Informatica Logo" [ref=e94]
        - list "Social Media Links" [ref=e95]:
          - listitem [ref=e96]:
            - link "Visit facebook" [ref=e97] [cursor=pointer]:
              - /url: https://www.facebook.com/InformaticaLLC
          - listitem [ref=e102]:
            - link "Visit linkedin" [ref=e103] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/informatica/
          - listitem [ref=e108]:
            - link "Visit youtube" [ref=e109] [cursor=pointer]:
              - /url: https://www.youtube.com/channel/UCvXtdT5kAsavz662XL7umvg
          - listitem [ref=e114]:
            - link "Visit instagram" [ref=e115] [cursor=pointer]:
              - /url: https://www.instagram.com/informaticacorp/
      - generic [ref=e122]:
        - list "Company Links" [ref=e123]:
          - listitem [ref=e124]:
            - link "Visit Contact Support" [ref=e125] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/services-and-training/customer-success-services/contact-us.html
              - text: Contact Support
          - listitem [ref=e126]:
            - link "Visit Terms of Use" [ref=e127] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/terms-of-use.html
              - text: Terms Of Use
          - listitem [ref=e128]:
            - link "Visit Trademarks" [ref=e129] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/trademarks.html
              - text: Trademarks
          - listitem [ref=e130]:
            - link "Visit Privacy Policy" [ref=e131] [cursor=pointer]:
              - /url: https://www-stage.informatica.com/privacy-policy.html
              - text: Privacy Policy
          - listitem [ref=e132]:
            - button "Cookie Preferences" [ref=e133] [cursor=pointer]
        - paragraph [ref=e134]: © 2026 Informatica. All Rights Reserved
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
> 17 |     expect.soft(await homePage.getPageTitle()).toBe('My Account');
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