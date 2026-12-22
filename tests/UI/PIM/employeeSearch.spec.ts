//Reading the test data from Excel file

import {test, expect} from "@playwright/test";
import { LoginPage } from "../../../src/UI/pages/login-page/LoginPage";
import { AddEmployee } from "../../../src/UI/pages/PIM/AddEmployee";
import {EmployeeSearch, LoginXlsxData} from "../../../src/UI/pages/PIM/EmployeeSearch";

import { ExcelHelper } from '../../../src/utils/ExcelHelper';

 const excelHelper = new ExcelHelper('src/test-data/qa/ExcelTestData.xlsx');
 const EmployeeSearchID = excelHelper.getSheetData<LoginXlsxData>('EmpSearch');
     

test.describe('Employee Search from Excel', () => {
  for (const [index, testData] of EmployeeSearchID.entries()) {
    const userIdLabel = testData.EmployeeId || `row-${index + 1}`;

//test('POM_Steps_Login test', async ({ page }) => { 
test(`Employee Search - ${userIdLabel} (${index + 1})`, async ({ page }) => {
    
    const loginPage = new LoginPage(page);
    const employeePage = new AddEmployee(page);
    const employeeSearch = new EmployeeSearch(page);
   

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

    await test.step('Search With EmployeeID', async () => {
        await employeeSearch.enterEmployeeIdForSearch(testData.EmployeeId);
    });
 
    await test.step('Click on Search Button', async () => {
        await employeeSearch.clickSearchButton();
    });

});

  }
});
  