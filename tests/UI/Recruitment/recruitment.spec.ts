//Reading common test data from common test data file - 
import {test, expect} from "@playwright/test";
import { LoginPage } from "../../../src/UI/pages/login-page/LoginPage";
import {Candidate} from "../../../src/UI/pages/recruitment-page/Candidate"

import { employeePersonalDetails } from "../../../src/test-data/qa/commonData/commondata";

test('Create candidate profile', async ({ page }) => { 
 
let employeeId: string; // this variable will hold the employee ID returned from the EmployeePage class

    const loginPage = new LoginPage(page);
    const candidate = new Candidate(page);
 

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

 await test.step('Click on Recruitment Menu', async () => {        
    await candidate.clickrecruitmentMenu();
 });

await test.step('User clicks on Add Employee button', async  () =>{
  await candidate.clickAddButton()
});

await test.step('User enters the firstname and LastName', async () => {
  await candidate.enterFirstName(employeePersonalDetails.firstName);
  await candidate.enterLastName(employeePersonalDetails.lastname);  
});
   
});