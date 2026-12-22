import {expect,Locator, Page} from "@playwright/test";

import { BasePage } from "../base-Page/BasePage";  

export class LoginPage extends BasePage
{   
    //we are declaring the variables as private which means its accessible only within the class and we are using readonly keyword which means the value of the variable cannot be changed once it is assigned.
    private readonly usernameTextbox: Locator;
    private readonly passwordTextbox: Locator;
    private readonly loginButton: Locator;  
     
      constructor(page: Page) {
        super(page); //calling the constructor of the parent class(BasePage) and passing the page object to it.
    //so base page and login page uses the same page instance.
    this.usernameTextbox = page.getByPlaceholder("Username");
    this.passwordTextbox = page.getByPlaceholder("Password");
    this.loginButton = page.locator("button[type='submit']");
    }

      async navigateToLoginPage(): Promise<void> {  
         if (process.env.TEST_EXECUTION_ENVIRONMENT === 'qa') {
            //await this.page.goto(`${process.env.BASE_URL_QA}`,{waitUntil: "load", timeout: 60000});
             await this.page.goto(`${process.env.BASE_URL_QA}`);
        
        }
        else
        if (process.env.TEST_EXECUTION_ENVIRONMENT === 'dev') {
            await this.page.goto(`${process.env.BASE_URL_DEV}`);
        }
    }

    async enterUsername(): Promise<void> {
        await this.fill(this.usernameTextbox, `${process.env.LOGIN_USERNAME}`);
    }

    async enterPassword(): Promise<void> {
        await this.fill(this.passwordTextbox, `${process.env.PASSWORD}`);
    }

    async clickLogin(): Promise<void> {
        await this.click(this.loginButton);
    }  

    async validatePageTitle(title:string): Promise<void>
    {
       await expect(this.page).toHaveTitle(title);
    }


//  async validateErrorMessage(expectedErrorMessage: string): Promise<void> {
//   await expect(this.page.getByRole('alert')).toContainText('Incorrect username or password.');
//  }

    //  async login(username: string, password: string): Promise<void>
    // {
    //     await this.enterUsername(username);
    //     await this.enterPassword(password);
    //     await this.clickLogin();
    // } 
}