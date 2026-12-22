import {Locator, Page} from "@playwright/test";
import {BasePage} from "../base-Page/BasePage";    

export class AddEmployee extends BasePage 
{
    
    constructor(page: Page)
    {
        super(page);      
    }

    private pimMenu = this.page.getByRole("link", { name: "PIM" });
    private addEmployeeButton = this.page.getByRole("button", { name: "Add" });
    private firstNameTextbox = this.page.getByPlaceholder("First Name");
    private lastNameTextbox = this.page.getByPlaceholder("Last Name");
    private employeePhotoUpload = this.page.locator('input[type="file"]');
    private createLoginDetailsToggle = this.page.locator('span.oxd-switch-input');
    private usernameTextbox = this.page.locator('input').nth(7);
    private passwordTextbox = this.page.locator('input[type="password"]').nth(1);
    private confirmPasswordTextbox = this.page.locator('input[type="password"]').first();
    private saveButton = this.page.getByRole("button", { name: "Save" });

    private sucessToastMessage = this.page.locator(".oxd-toast--success");
    private employeeIdTextbox = this.page.locator('.oxd-input--active').nth(4);
    private personalDetailsEmployeeId = this.page.getByRole('textbox').nth(4);

    //Additional Employee details
    private driversLiscenceTextbox = this.page.locator(".oxd-input").nth(6);
    private liscenceExpiryDateTextbox = this.page.getByRole('textbox', {name:'yyy-dd-mm'}).first();
    private nationalityDropdown = this.page.locator(".oxd-select-text-input").first();
    private maritalStatusDropdown = this.page.locator("oxd-select-text-input").nth(1);
    private dateOfBirthTextbox = this.page.getByRole('textbox',{name:'yyyy-dd-mm'}).nth(1);
    private personalDetailsSaveButton = this.page.getByRole('button',{name:'save'}).first();
    private bloodGroupDropdown = this.page.locator(".oxd-select-text-input").nth(2);
    private customFieldsSaveButton = this.page.getByRole('button',{name:'Save'}).last();

    //Emp Search
    private employeeNameSearchTextbox = this.page.locator('.oxd-input').first();
    private employeeIdSearchTextbox = this.page.locator('.oxd-input').nth(1);
    private searchButton = this.page.getByRole('button',{name:'Search'});
    private searchResultEmployeeId = this.page.locator('.oxd-table-card [role="cell]').nth(1);


    //dummy
    private heading=this.page.getByRole("button",{name:'Register Account'});
    private b1=this.page.getByRole("link",{name:'Privacy Policy'});


    async clickPIMMenu()
    {
        await this.pimMenu.click();
    }

    async clickAddEmployeeButton()
    {
        await this.addEmployeeButton.click();
    }
    async enterFirstName(firstName: string)
    {
        await this.firstNameTextbox.fill(firstName);
    }
    async enterLastName(lastName: string)
    {
        await this.lastNameTextbox.fill(lastName);
    }
    async uploadEmployeePhoto(filePath: string)
    {
        await this.employeePhotoUpload.setInputFiles(filePath);
    }
    async enableLoginDetails()
    {
        await this.createLoginDetailsToggle.click();
    }
    async enterUsername(username: string)
    {
        await this.usernameTextbox.fill(username);
    }
    async enterPassword(password: string)
    {
        await this.passwordTextbox.fill(password);
    }
    async confirmPassword(confirmPassword: string)
    {
        await this.confirmPasswordTextbox.fill(confirmPassword);
    }
       async getEmployeeId(): Promise<string>
    {   //.inputValue() method is used to get or extract the value of the input field
        const value= await this.employeeIdTextbox.inputValue();
        console.log("EmployeenId", value);
        return value.trim(); 
    }
    async clickSaveButton()
    {
        await this.saveButton.click();
    }
    async waitForSuccessToastMessage()
    {
        await this.waitForVisible(this.sucessToastMessage);
    }
    async getSuccessToastMessage(): Promise<string | null>
    {
        return (await this.sucessToastMessage.textContent());
    }
 
    async waitForFirstNameField()
    {
        await this.firstNameTextbox.waitFor({state: "visible"});
    }
    async getDisplayedFirstName(): Promise<string>
    {
        return (await this.firstNameTextbox.inputValue()).trim();
    }
    async getDisplayedLastName(): Promise<string>
    {
        return (await this.lastNameTextbox.inputValue()).trim();
    }
    async getDisplayedEmployeeId(): Promise<string>
    {
        return (await this.personalDetailsEmployeeId.inputValue()).trim();
    }
    
    //Additional Employee details actions
    async enterDriversLiscenceNumber(value:string)
    {
        await this.driversLiscenceTextbox.fill(value);
    }
    async enterLiscenceExpiryDate(value:string)
    {
        await this.liscenceExpiryDateTextbox.fill(value);
    }
    async enterDateOfBirth(value:string)
    {
        await this.dateOfBirthTextbox.fill(value);
    }
    async selectNationality(value:string)
    {
         await this.nationalityDropdown.click();
         await this.page.getByRole('option',{name:value}).click();        
    }
    async selectMaritalStatus(value:string)
    {
        await this.maritalStatusDropdown.click();
        await this.page.getByRole('option',{name:value}).click();
    }
    async selectGender(gender:string)
    {
        const value = gender.toLowerCase()==="male"? "1" :"2";
        await this.page.locator('input[type="radio"][value="${value}"]').click({force:true})    
    }
    async selectBloodGroup(value:string)
    {
        await this.bloodGroupDropdown.click();
        await this.page.getByRole('option',{name:value}).click();
    }
    async clickPersonalSave()
    {
        await this.personalDetailsSaveButton.click();
    }
    async  clickCustomSave()
    {
        await this.customFieldsSaveButton.click();
    }

    //employeeSearch
    async enterEmployeeNameForSearch(employeeName: string)
    {
        await this.employeeNameSearchTextbox.fill(employeeName);
    }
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


}
