import {Locator, Page} from "@playwright/test";
import {BasePage} from "../base-Page/BasePage";    

export interface LoginXlsxData {
  EmployeeId: string;
}

export class EmployeeSearch extends BasePage 
{
    
    constructor(page: Page)
    {
        super(page);      
    }
    private employeeIdSearchTextbox = this.page.locator('.oxd-input').nth(1);
    private searchButton = this.page.getByRole('button',{name:'Search'});
    private searchResultEmployeeId = this.page.locator('.oxd-table-card [role="cell]').nth(1)
       
   async enterEmployeeIdForSearch(employeeId: string)
    {
        await this.employeeIdSearchTextbox.fill(employeeId);
    }
    async clickSearchButton()
    {
        await this.searchButton.click();
    }
    async getSearchResultEmployeeId(): Promise<string>
    {
        return (await this.searchResultEmployeeId.textContent())?.trim() ?? "";
    }
   
    async getEmployeeRowById(employeeId: string) {
     await this.page
    .getByRole('row')
    .filter({ hasText: employeeId })
    .click();
}
    

}
