import { test, expect } from '@playwright/test';
// @ts-check


test('API testing GET data', async ({ request }) => {
    const response = await request.get("https://restful-booker.herokuapp.com/booking/2");
    console.log(await response.json());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
});

test('API testing GET data-1', async ({ request }) => {
    const response = await request.get("https://restful-booker.herokuapp.com/booking");
    console.log(await response.json());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
});

test('API testing GET data-2', async ({ request }) => {
    const response = await request.get("https://restful-booker.herokuapp.com/booking",
      {
params: {
firstname: "Susan",
lastname: "Jackson"
}
});
    console.log(await response.json());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
});

