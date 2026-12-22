//Booking ID Added here is the BOOking ID Generated from the Get_BookingDetails.spec TC
//Cookie added here is the Token generated from Token.spec TC
import {test,expect} from '@playwright/test'



interface BookingDetails {
  firstname: string;  
  lastname: string
}

// Equivalent to a Cucumber Scenario Outline "Examples:" table
const bookingDetails: BookingDetails[] = [
  {
    firstname: 'Kora',  
    lastname:'Andrew'
  },
 
];

 //if we want to deal with headers, we can use header
 const requestHeader = {
    'content-Type' : 'application/json',
    'cookie':'token=08a0a5a8af71539'
 }

 test("Update user using PATCH API", async({request}) =>
{
  const response = await request.get("https://restful-booker.herokuapp.com/booking/325", 
    {
   headers:requestHeader,
    data :
     {
       firstname: 'Kora',  
         lastname:'Andrew'
     }
   });

   const responseBody = await response.json();
   console.log(response.status());
   expect (response.status()).toBe(200);

   //expect (response.headers()['content-type']).toBeDefined();
   //expect (response.headers()['content-type']).toContain('application/json');
   
})
