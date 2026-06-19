import { test, expect } from '@playwright/test';

  
  test('test My account menu', async ({page})=>{
   await page.goto("https://ecommerce-playground.lambdatest.io");
   await page.hover('text=My account');
   await page.click('text=Login');
   await page.fill('#input-email','user@example.com');
   await page.fill('#input-password','Pass123$");')
   await page.click('text=Login');
   await expect(page).toHaveURL(/account/);
  await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
  await expect(page).toHaveTitle(/My Account/);
  });
  


test('can see Mega Menu dropdown list items upon hover', async({page})=>{
  await page.goto("https://ecommerce-playground.lambdatest.io/");
  await page.locator("//a[@data-toggle='dropdown']//span[contains(.,'Mega Menu')]").hover();
  await page.getByText('Apple').first().click();
await expect(page).toHaveURL('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
});

test('can see items listed under Apple category for Mobiles', async({page})=>{
await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
await page.locator("//a[contains(.,'iPhone')]").first().click();
await expect(page).toHaveURL('https://ecommerce-playground.lambdatest.io/index.php?route=product/product&manufacturer_id=8&product_id=40');
});




test('Expand filter section', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
const chevronIcon = page.locator(
    'i.fas.fa-chevron-circle-down.ml-auto'
  );

  await expect(chevronIcon).toBeVisible();
  await chevronIcon.click();
  const filterOptions = page.locator('.card-body');
  await expect(filterOptions).toBeVisible();
});