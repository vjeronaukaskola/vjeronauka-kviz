const {test,expect}=require('@playwright/test');
test('Drugi preglednik počinje od nule; odjava i novi učenik čuvaju odvojeni napredak',async({page,browser})=>{
  await page.goto('/');await page.locator('#resume').click();
  await page.locator('#options input').first().check();await page.locator('#checkAnswer').click();
  await page.locator('#signOut').click();await expect(page.locator('#sessionGate')).toBeVisible();
  await page.reload();await expect(page.locator('main')).toBeHidden();
  const other=await browser.newContext(),otherPage=await other.newPage();
  await otherPage.goto('http://127.0.0.1:8000/');await expect(otherPage.locator('#dashboardStats')).toContainText('0 / 1393');await other.close();
  await page.locator('#newLearner').click();await expect(page.locator('#dashboardStats')).toContainText('0 / 1393');
  await page.locator('#signOut').click();await page.locator('#localProfile').selectOption('legacy');
  await page.locator('#signIn').click();await expect(page.locator('#dashboardStats')).toContainText('1 / 1393');
});
