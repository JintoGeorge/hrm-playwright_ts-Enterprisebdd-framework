import {expect,Locator, Page} from "@playwright/test";
import {BasePage} from "../base-Page/BasePage";

export class EmployeeContacts extends BasePage
{
    constructor(page: Page)
    {
        super(page);      
    }   


private contactmenu = this.page.getByRole("link", { name: "Contact Details" });
private stateTextBox =  this.page
  .locator('.oxd-input-group')
  .filter({ has: this.page.getByText('State/Province', { exact: true }) })
  .locator('input');

  private countrydropdropdown = this.page
  .locator('.oxd-input-group')
  .filter({ has: this.page.getByText('Country', { exact: true }) })
  .locator('.oxd-select-text');

  private mobileTextBox = this.page
  .locator('.oxd-input-group')
  .filter({ has: this.page.getByText('Mobile', { exact: true }) })
  .locator('input');


private saveButton = this.page.getByRole('button', { name: 'Save', exact: true });

async clickOnContactMenu()
    {
        await this.contactmenu.click();
       
    }
    async enterState(state: string)
    {
        await expect(this.stateTextBox).toBeVisible();
        await this.stateTextBox.fill(state);
    }

    async selectCountry(country: string)
    {
       // await this.countrydropdropdown.click();
       //await this.countrydropdropdown.selectOption(country);

       //await page.getByText('-- Select --').click();
      // await this.page.locator('div').filter({ hasText: /^India$/ }).first().click();
     await this.page.locator(`//div[normalize-space()='${country}']`).first().click();
     //await this.page.locator('div').getByText(country, { exact: true }).first().click();

       
    }
    async enterMobileNumber(MobNo: string)
    {
        await this.mobileTextBox.fill(MobNo);
    }
    async clickOnSave()
    {
        await this.saveButton.click();
    }

}