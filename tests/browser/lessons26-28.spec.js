const {test,expect}=require('@playwright/test');
for(const [slug,count,texts] of [['moj-ummete-radionica',20,5],['oblici-muslimanskog-zajednistva',40,10],['nastanak-razvoj-iz-bih',40,8]]){
 test(`${slug}: bodovanje, izbor pitanja, tekstovi i offline nastavak`,async({page,context})=>{
  await page.goto('/?lekcija='+slug);await page.locator('#resume').click();
  await expect(page.locator('#numbers button')).toHaveCount(count);
  await page.locator('#numbers button').last().click();
  const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);
  await page.locator(`#options input[value="${correct}"]`).check();await page.locator('#finish').click();
  await expect(page.locator('#summary')).toContainText(`Tačno 1, netačno 0, neodgovoreno ${count-1}`);
  await page.setViewportSize({width:390,height:844});await page.locator('#notesMode').click();
  if(slug==='nastanak-razvoj-iz-bih') await expect(page.locator('.lesson-table tbody tr')).toHaveCount(5);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('#practiceMode').click();await expect(page.locator('#exerciseSelect button')).toHaveCount(texts);
  await page.locator('#clozeMode').click();await page.locator('#clozeSelect').selectOption(String(texts-1));
  const title=await page.locator('#clozeTitle').textContent();
  expect(await page.locator('.cloze-gap').count()).toBeGreaterThanOrEqual(2);
  expect(await page.locator('.cloze-gap').count()).toBeLessThanOrEqual(15);
  await page.locator('#clozeBank button').first().click();
  await page.evaluate(async()=>{await saveProgress();await navigator.serviceWorker.ready});
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);await page.reload();await page.locator('#resume').click();
  await expect(page.locator('#clozeTitle')).toHaveText(title);
  await expect(page.locator('#clozeInput0')).not.toHaveText('Odaberi riječ');
 });
}
