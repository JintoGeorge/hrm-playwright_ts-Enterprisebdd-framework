import { test, expect } from '@playwright/test';
import { JsonHelper } from '../../src/utils/JsonHelper';
import { ApiClient } from '../../src/utils/ApiClient';


import { employeePersonalDetails } from "../../src/test-data/qa/commonData/commondata";

interface BookingDetails {
  firstname: string;
  lastname: string;
}

// Equivalent to a Cucumber Scenario Outline "Examples:" table
const bookingDetails: BookingDetails[] = [
  {
    firstname: 'John',
    lastname: 'Kerala',
  },
];

let generatedBookingId:string;
test.describe('Booking API', () => {
  for (const row of bookingDetails) {
    test(`Create booking for ${row.firstname} ${row.lastname}`, async ({ request }) => {
      const apiClient = new ApiClient(request);

      const requestBody = JsonHelper.buildPayloadFromTemplate(
        'Booking.json',
        {
          firstname: row.firstname,
          lastname: row.lastname,
        },
        { strictNoUnreplaced: true }
      );

      const response = await apiClient.postJson('Booking', requestBody);

      expect(response.status()).toBe(200);

      const responseBody = await response.json();
      expect(responseBody).toHaveProperty('bookingid');
      //const generatedBookingId = responseBody.bookingid;
      generatedBookingId = responseBody.bookingid;
      console.log("generated id ="+generatedBookingId );
      expect(responseBody.booking).toMatchObject({
        firstname: row.firstname,
        lastname: row.lastname,
        totalprice: 111,
        depositpaid: true,
        additionalneeds: 'Breakfast',
      });
    });
  }

  test("chaining - retrieving Booking", async({request}) =>
  {
    console.log("generated id="+generatedBookingId);
    const endpoint = `https://restful-booker.herokuapp.com/booking/${generatedBookingId}`;
                      
    console.log("endpoint="+endpoint )
// const response = await request.get("https://restful-booker.herokuapp.com/booking/${generatedBookingId}`"); 
const response =await request.get(endpoint);
 expect(response.status()).toBe(200);



 //not required here. reading data
 console.log("employee data Fetching"+employeePersonalDetails.bloodGroup);
 
});
});