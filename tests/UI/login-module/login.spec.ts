//Login

import {test, expect} from "@playwright/test";
import { LoginPage } from "../../../src/UI/pages/login-page/LoginPage";

test('POM_Login test', async ({ page }) => { 
    //create object of the LoginPage class and pass the page object to it.
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.enterUsername();
    await loginPage.enterPassword();
    await loginPage.clickLogin();
    await loginPage.validatePageTitle('OrangeHRM');    
});