//Booking ID Added here is the BOOking ID Generated from the Get_BookingDetails.spec TC

import {test,expect} from '@playwright/test'


interface BookingDetails {
  BookingID: string;  
}

// Equivalent to a Cucumber Scenario Outline "Examples:" table
const bookingDetails: BookingDetails[] = [
  {
    BookingID: '808',  
  },
 
];

 //if we want to deal with headers, we can use header
 const requestHeader = {
    'content-Type' : 'application/json',
    'Accept': 'application/sjon'
 }

for (const row of bookingDetails) {
  test("Get user details using GET API", async ({ request }) => {
    const response = await request.get(
      `https://restful-booker.herokuapp.com/booking/${row.BookingID}`
    );
   
    const responseBody = await response.json();
    console.log(response.status());
    expect(response.status()).toBe(200);

    // expect(response.headers()['content-type']).toBeDefined();
    // expect(response.headers()['content-type']).toContain('application/json');
  });
}
