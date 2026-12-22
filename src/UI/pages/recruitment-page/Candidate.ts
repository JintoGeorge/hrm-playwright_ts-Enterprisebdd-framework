import {expect,Locator, Page} from "@playwright/test";
import {BasePage} from "../base-Page/BasePage";

export class Candidate extends BasePage
{
    constructor(page: Page)
    {
        super(page);      
    }  
    
    private recruitmentMenu = this.page.getByRole('link', { name: 'Recruitment' });
    private addButtton = this.page.getByRole('button', { name: ' Add' });
    private firstNameTextBox =this.page.getByRole('textbox', { name: 'First Name' });
    //await page.getByRole('textbox', { name: 'First Name' }).fill('John');
    private lastNameTextBox = this.page.getByRole('textbox', { name: 'Last Name' });
    //await page.getByRole('textbox', { name: 'Last Name' }).fill('Francis');
    private vacancyDropDown =this.page.getByText('-- Select --');
    private vacancyDropDownValue = this.page.locator('i').nth(5);
    
    private emailTextBox= this.page.getByRole('textbox', { name: 'Type here' }).first();
    
    private contactNoTextBox = this.page.getByRole('textbox', { name: 'Type here' }).nth(1);
    private DocUpload =  this.page.getByText('Browse');
    private fileUpload =  this.page.getByRole('button', { name: 'Choose File' });
   
    private keywordTextBox = this.page.getByRole('textbox', { name: 'Enter comma seperated words...' });
    private noteTextArea = this.page.locator('textarea');
    private saveButton = this.page.getByRole('button', { name: 'Save' });
    //  await page.locator('textarea').click();
    //  await page.locator('textarea').fill('Expericed Professions');
    // await page.getByRole('button', { name: 'Save' }).click();
    // await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addCandidate/84');

    async clickrecruitmentMenu()
    {
        await this.recruitmentMenu.click();
    }
    async clickAddButton()
    {
        await this.addButtton.click();
    }

    async enterFirstName(firstName: string)
    {
        await this.firstNameTextBox.fill(firstName);
    }
    async enterLastName(LastName: string)
    {
        await this.firstNameTextBox.fill(LastName);
    }
    async enterVacancyOption()
    {
        await this.vacancyDropDown.click();
        await this.vacancyDropDownValue.click();
    }
     async enterEmail(emailId: string)
    {
        await this.emailTextBox.fill(emailId);
    }
    async contactNo(contactNo: string)
    {
        await this.contactNoTextBox.fill(contactNo);
    }
    async uploadFile(fileName: string)
    {
        await this.DocUpload.click();
        await this.fileUpload.setInputFiles(fileName);
    }
     async enterKeyword(skillkeywords: string)
    {
        await this.keywordTextBox.fill(skillkeywords);
    }
    async enterNote(notes: string)
    {
        await this.noteTextArea.click();
         await this.noteTextArea.fill(notes);
    }
    async clickonSaveButton()
    {
       await this.saveButton.click(); 
    }
}