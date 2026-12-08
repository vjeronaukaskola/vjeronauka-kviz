const {test,expect}=require('@playwright/test');
for(const [slug,count,texts,idx,gaps,title] of [['pjesma-o-bosni',12,7,6,15,'Pjesma o Bosni'],['objekti-nastali-iz-duhovnosti',80,20,0,15,'Graditelji Allahovih džamija']]){
 test(`${slug}: izbor pitanja, bodovanje, tekstovi, mobilni i offline nastavak`,async({page,context})=>{
  await page.goto('/?lekcija='+slug);await page.locator('#resume').click();
  await expect(page.locator('#numbers button')).toHaveCount(count);
  await page.locator('#numbers button').last().click();
  const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);
  await page.locator(`#options input[value="${correct}"]`).check();await page.locator('#finish').click();
  await expect(page.locator('#summary')).toContainText(`Tačno 1, netačno 0, neodgovoreno ${count-1}`);
  await page.locator('#notesMode').click();
  if(count===80)await expect(page.locator('.lesson-table tbody tr')).toHaveCount(8);
  await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('#practiceMode').click();await expect(page.locator('#exerciseSelect button')).toHaveCount(texts);
  await page.locator('#clozeMode').click();await page.locator('#clozeSelect').selectOption(String(idx));
  await expect(page.locator('.cloze-gap')).toHaveCount(gaps);await page.locator('#clozeBank button').first().click();
  await page.evaluate(async()=>{await saveProgress();await navigator.serviceWorker.ready});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);await page.reload();await page.locator('#resume').click();
  await expect(page.locator('#clozeTitle')).toContainText(title);await expect(page.locator('#clozeInput0')).not.toHaveText('Odaberi riječ');
  if(count===80){await page.locator('#clozeSelect').selectOption('7');await expect(page.locator('.cloze-gap')).toHaveCount(2);await expect(page.locator('#clozeTitle')).toContainText('Ulazak u džamiju');}
 });
}
