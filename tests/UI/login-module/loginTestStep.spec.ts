//Login based on Test.step

import {test, expect} from "@playwright/test";
import { LoginPage } from "../../../src/UI/pages/login-page/LoginPage";

test('POM_Steps_Login test', async ({ page }) => { 
    
    const loginPage = new LoginPage(page);

    await test.step('Navigate to OranageHRM Login Page', async () => {
    await loginPage.navigateToLoginPage();
 });


  await test.step('Enter Login Details', async () => {
     await loginPage.enterUsername();
     await loginPage.enterPassword();
 });

 await test.step('Click on Login Button', async () => {
  await loginPage.clickLogin();
 });

 await test.step('Verify Page Title', async () => {
  await loginPage.validatePageTitle('OrangeHRM'); 
 });
    
});