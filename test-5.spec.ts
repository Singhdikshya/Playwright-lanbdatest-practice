import { test, expect } from '@playwright/test';

test('filter up down arrow ', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('.card-header').click();
  await page.locator('.card-header').click();});
  
  test('Filter-Price criteria ', async ({ page }) => {
    await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('#mz-filter-content-0 > .mz-filter-group.price > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect (page.locator('#mz-filter-panel-0-0')).toBeHidden();
  await page.locator('#mz-filter-content-0 > .mz-filter-group.price > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect (page.locator('#mz-filter-panel-0-0')).toBeVisible();
  await page.pause();
  await page.locator('#mz-filter-panel-0-0  input[placeholder="Minimum Price"]').fill('300');
  await expect(page.locator('#mz-filter-panel-0-0 input[placeholder="Minimum Price"]')).toHaveValue('300');
  await page.locator('#mz-filter-panel-0-0  input[placeholder="Maximum Price"]').fill('1500');
  await expect(page.locator('#mz-filter-panel-0-0 input[placeholder="Maximum Price"]')).toHaveValue('1500');
  
  });

test('Filter-Search criteria criteria ', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('#mz-filter-content-0 > .mz-filter-group.search > .mz-filter-group-header > .fas.fa-angle-up').click();
  await expect(page.locator('#mz-filter-panel-0-1')).toBeHidden();
  await page.locator('#mz-filter-content-0 > .mz-filter-group.search > .mz-filter-group-header > .fas.fa-angle-up').click();
  await expect(page.locator('#mz-filter-panel-0-1')).toBeVisible();});
  
test('Filter-Color criteria ', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('#mz-filter-content-0 > div:nth-child(3) > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-2')).toBeHidden();
  await page.locator('#mz-filter-content-0 > div:nth-child(3) > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-2')).toBeVisible();
  const colorpanel=await page.locator('#mz-filter-panel-0-2');
  const colorgroup=await colorpanel.locator('.mz-filter-group-content.more');
  const colorvalue=await colorgroup.locator('.mz-filter-value.image.default .custom-control-label').getByAltText('Green').click();
  await expect(page).toHaveURL('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8&mz_fc=30');
});
  
test('Filter-Availability criteria ', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  
  await page.locator('#mz-filter-content-0 > .mz-filter-group.stock_status > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
   await expect(page.locator('#mz-filter-panel-0-3')).toBeHidden();
  await page.locator('#mz-filter-content-0 > .mz-filter-group.stock_status > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
   await expect(page.locator('#mz-filter-panel-0-3')).toBeVisible();
  //await page.locator('#mz-filter-panel-0-3 > .mz-filter-group-content.more > .mz-filter-value').setChecked(true);
});
  
test('Filter-Size criteria ', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('#mz-filter-content-0 > div:nth-child(5)  > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-4')).toBeHidden();
  await page.locator('#mz-filter-content-0 > div:nth-child(5)  > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-4')).toBeVisible();
});
  
  test('Filter-Discount criteria ', async ({ page }) => {
    await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('#mz-filter-content-0 > .mz-filter-group.discount > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-5')).toBeHidden();
  await page.locator('#mz-filter-content-0 > .mz-filter-group.discount > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-5')).toBeVisible();
});
  
test('Filter-Rating criteria ', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/manufacturer/info&manufacturer_id=8');
  await page.locator('#mz-filter-content-0 > .mz-filter-group.rating > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-6')).toBeHidden();
  await page.locator('#mz-filter-content-0 > .mz-filter-group.rating > .mz-filter-group-header > .fas.fa-angle-up.ml-auto').click();
  await expect(page.locator('#mz-filter-panel-0-6')).toBeVisible();
});




test("dropdown - single option", async({page}) => {
await page.goto("https://www.lambdatest.com/selenium-playground/select-dropdown-demo");
await page.locator(' .px-10.pt-10.pb-5 > #select-demo').selectOption({value:"Friday"});
await page.pause();
const text = await page.locator('.px-10.pt-10.pb-5 > .selected-value').count();
console.log(text);
//await expect(page.locator('.px-10.pt-10.pb-5 > .selected-value')).toHaveText("Day selected :- Friday");
//await expect(page.locator('.px-10.pt-10.pb-5 > .selected-value')).not.toHaveText('', {
  //timeout: 10000,
//});
});

test('scroll to element and click', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground/scrollbars-demo');
  const element = page.locator('.w-full').getByRole("button").nth(1);
  await element.scrollIntoViewIfNeeded();
  await element.click();
});

