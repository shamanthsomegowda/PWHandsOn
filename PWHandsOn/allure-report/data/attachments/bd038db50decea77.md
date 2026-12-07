# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC01_VerifyLoginFunctionality.spec.ts >> user is able to login to app test
- Location: tests\TC01_VerifyLoginFunctionality.spec.ts:15:1

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://accounts-stage.informatica.com/", waiting until "load"

```

# Test source

```ts
  1  | import type { Locator, Page } from "@playwright/test";
  2  | import { BasePage } from "../pages/BasePage.js";
  3  | 
  4  | 
  5  | export class LoginPage extends BasePage {
  6  | 
  7  |     //private Locators: 
  8  |     private readonly emailID: Locator;
  9  |     private readonly password: Locator;
  10 |     private readonly loginBtn: Locator;
  11 | 
  12 | 
  13 |     //const... of the class: init the locators
  14 |     constructor(page: Page) {
  15 |         super(page);
  16 |         this.emailID = page.getByPlaceholder('Email');
  17 |         this.password = page.getByPlaceholder('Password');
  18 |         this.loginBtn = page.getByRole('button', { name: 'Login' });
  19 |     };
  20 | 
  21 |     //public page actions(methods)/behaviour
  22 |     async goToLoginPage(path:string): Promise<void> {
> 23 |         await this.page.goto(`${path}`);
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  24 |     }
  25 | 
  26 |     async getLoginPageTitle(): Promise<string> {
  27 |         return await this.page.title();
  28 |     }
  29 | 
  30 |     async doLogin(emailID: string, password: string): Promise<void> {
  31 |         await this.emailID.fill(emailID);
  32 |         await this.password.fill(emailID);
  33 |         await this.loginBtn.click();
  34 |     }
  35 | 
  36 | }
  37 | 
  38 | 
  39 | 
  40 | 
```