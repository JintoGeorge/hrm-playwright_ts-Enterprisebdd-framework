//this class is used to generate random data for testing purposes.
//import faker library to generate random data - https://fakerjs.dev/api/
import { faker } from '@faker-js/faker';

export class TestDataGenerator 
{
 static generateEmployeeData()
 {
    return{
    
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        username: faker.internet.username(),
       // password: faker.internet.password() //there is password and confirm password. as it is randolmly generated, the password may be different for both
        password: "Admin@123" //using fixed password for both password and confirm password fields
 }; 
} 
}



