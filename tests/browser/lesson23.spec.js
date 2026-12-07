const {test,expect}=require('@playwright/test');
test('Kako biti moralan: pitanja, dova, dopune i offline nastavak',async({page,context})=>{
  await page.goto('/?lekcija=kako-biti-moralan');await page.locator('#resume').click();
  await expect(page.locator('#numbers button')).toHaveCount(30);
  for(let i=0;i<30;i++){
    const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);
    await page.locator(`#options input[value="${correct}"]`).check();
    if(i<29)await page.locator('#next').click();
  }
  await page.locator('#finish').click();await expect(page.locator('#score')).toHaveText('30 / 30');
  await page.locator('#practiceMode').click();await expect(page.locator('#exerciseSelect button')).toHaveCount(9);
  await page.locator('#clozeMode').click();await page.locator('#clozeSelect').selectOption('7');
  await expect(page.locator('.cloze-gap')).toHaveCount(9);
  await page.locator('#clozeBank button').first().click();
  await page.evaluate(async()=>{await saveProgress();await navigator.serviceWorker.ready});
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);await page.reload();await page.locator('#resume').click();
  await expect(page.locator('#clozeTitle')).toContainText('Dova za uputu');
  await expect(page.locator('#clozeInput0')).not.toHaveText('Odaberi riječ');
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
