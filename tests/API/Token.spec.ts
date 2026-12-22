import { test, expect } from '@playwright/test';
import { JsonHelper } from '../../src/utils/JsonHelper';
import { ApiClient } from '../../src/utils/ApiClient';

interface BookingDetails {
  username: string;
  password: string;
}

// Equivalent to a Cucumber Scenario Outline "Examples:" table
const bookingDetails: BookingDetails[] = [
  {
    username: 'John',
    password: 'Kerala',
  }
 
];

test.describe('Token API', () => {
  for (const row of bookingDetails) {
    test(`token for ${row.username} ${row.password}`, async ({ request }) => {
      const apiClient = new ApiClient(request);

      const requestBody = JsonHelper.buildPayloadFromTemplate(
        'token.json',
        {
          username: row.username,
          password: row.password,
        },
        { strictNoUnreplaced: true }
      );

      const response = await apiClient.postJson('Token', requestBody);
      expect(response.status()).toBe(200);
      const responseBody = await response.json();
     // expect(responseBody).toHaveProperty('token');
    });
  }
});