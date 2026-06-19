import { test, expect } from '@playwright/test';
test("SingleCheckbox", async ({ page }) => {

await page.goto("https://www.testmuai.com/selenium-playground/checkbox-demo/")

//const singleCheckbox = page.locator("id=isAgeSelected");
const singleCheckbox = page.getByLabel("Click on check box");
expect(singleCheckbox).not.toBeChecked();
await singleCheckbox.check();
expect(singleCheckbox).toBeChecked();


});

test('Multiple check boxes', async ({page}) => {
  await page.goto("https://www.testmuai.com/selenium-playground/checkbox-demo/")
  const check1=page.locator('.mt-40').getByLabel("Option 1");
  const check2=page.locator('.mt-40').getByLabel("Option 2");
  await expect(check1).not.toBeChecked();
  await check1.check();
  await expect(check1).toBeChecked();
  await page.pause();
  await expect(check2).not.toBeChecked();
  await check2.check();
  await expect(check2).toBeChecked();

});


