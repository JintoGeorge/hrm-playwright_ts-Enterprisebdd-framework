//Test Data Geenration using Faker Library under the TestDataGenerator

import {test, expect} from "@playwright/test";
import { LoginPage } from "../../../src/UI/pages/login-page/LoginPage";
import { AddEmployee } from "../../../src/UI/pages/PIM/AddEmployee";
import {TestDataGenerator} from "../../../src/utils/TestDataGenerator";

test('Add Employee Details', async ({ page }) => { 
 
let employeeId: string; // this variable will hold the employee ID returned from the EmployeePage class

    const loginPage = new LoginPage(page);
    const employeePage = new AddEmployee(page);
    const employeeData = TestDataGenerator.generateEmployeeData();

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

 await test.step('Click on PIM Menu', async () => {        
    await employeePage.clickPIMMenu();
 });

await test.step('User clicks on Add Employee button', async  () =>{
  await employeePage.clickAddEmployeeButton();
});

await test.step('User enters employee details using fakerData', async () => {
  await employeePage.enterFirstName(employeeData.firstName);
  await employeePage.enterLastName(employeeData.lastName);  
});

await test.step('User uploads employee photo', async () => {
   await employeePage.uploadEmployeePhoto("D:\\orangehrm-playwright_ts-bdd-framework\\src\\test-data\\qa\\images\\empPhoto.jpg");
 });

await test.step('user enables Create Login Details option', async () => {
 await employeePage.enableLoginDetails();
});

await test.step('user enters login credentials using fakerData', async () => {
  await employeePage.enterUsername(employeeData.username);
  await employeePage.enterPassword(employeeData.password);
  await employeePage.confirmPassword(employeeData.password);
});

await test.step('user clicks on Save button', async () => {
  employeeId = await employeePage.getEmployeeId(); // store the employee ID in the variable
  console.log("Actual Employee ID:", employeeId);
  await employeePage.clickSaveButton();
});
   
});