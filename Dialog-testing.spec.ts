import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright'; 

test("Alert handling", async ({ page }) => {
await page.goto("https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo");
await expect(page.on('dialog', async(alert) => {
const text= await alert.message();
console.log(text);
  await alert.accept();
  
}));
await page.locator('.w-full').getByRole("button").nth(0).click();
});



test("Prompt handling", async ({ page }) => {
await page.goto("https://testautomationpractice.blogspot.com");
//Registering a dialog handler
page.on("dialog", (dialog) => {
console.log("Dialog type is:", dialog.type());
console.log("Dialog message is:", dialog.message());
dialog.accept("Dikshya");


})

await page.locator('#promptBtn').click();
const result = await page.locator("#demo").innerText();
console.log(result);
expect(result).toBe("Hello Dikshya! How are you today?");
});
