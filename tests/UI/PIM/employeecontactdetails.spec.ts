//Data Driven Approach - equivalent to a Cucumber Scenario Outline

import {test, expect} from "@playwright/test";
import { LoginPage } from "../../../src/UI/pages/login-page/LoginPage";
import { AddEmployee } from "../../../src/UI/pages/PIM/AddEmployee";
import {EmployeeSearch} from "../../../src/UI/pages/PIM/EmployeeSearch";
import {EmployeeContacts} from "../../../src/UI/pages/PIM/EmployeeContacts";


interface ContactDetails {
  empid: string;
  state: string;
  country: string;
  Mob:string;
}

// Equivalent to a Cucumber Scenario Outline "Examples:" table
const contactDetails: ContactDetails[] = [
    {
    empid: '3200',
    state: 'Kerala',
    country: 'India',
    Mob: '123-456-7890'
    },
    { 
    empid: '5000', 
    state: 'Kerala',
    country: 'India',
    Mob: '123-456-7890'
    },
  // Add as many rows as you need here—no duplicated test blocks
]

test.describe('Update Employee Contact Details', () => {
  for (const [index, row] of contactDetails.entries()) {
    test(`Contact detail update attempt #${index + 1} with user "${row.empid}"`, async ({ page }) => {
         const loginPage = new LoginPage(page);
         const employeePage = new AddEmployee(page);
         const employeeSearch = new EmployeeSearch(page);
         const employeeContactDetails = new EmployeeContacts(page);
     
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
        await employeeSearch.enterEmployeeIdForSearch(row.empid);
    });
 
    await test.step('Click on Search Button', async () => {
        await employeeSearch.clickSearchButton();
    });

    await test.step('Click on Employee Row', async () => {
        await employeeSearch.getEmployeeRowById(row.empid);
    });

    await test.step('Click on Contact Menu', async () => {
        await employeeContactDetails.clickOnContactMenu();
    });

    await test.step('Enter State', async () => {
        await employeeContactDetails.enterState(row.state);
    }); 
    await test.step('Select Country', async () => {
        await employeeContactDetails.selectCountry(row.country);
    });
    await test.step('Enter Mobile Number', async () => {
        await employeeContactDetails.enterMobileNumber(row.Mob);
    });
    // await test.step('Click on Save Button', async () => {
    //     await employeeContactDetails.clickOnSave();
    // }); 


});
  }
});