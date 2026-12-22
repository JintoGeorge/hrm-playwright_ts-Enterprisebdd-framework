import { test, expect } from '@playwright/test';
import { JsonHelper } from '../../src/utils/JsonHelper';
import { ApiClient } from '../../src/utils/ApiClient';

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
  {
    firstname: 'Kiran',
    lastname: 'Mohan',
  },
];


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
      const generatedBookingId = responseBody.bookingid;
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

});