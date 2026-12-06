const {test,expect}=require('@playwright/test');
test('Lekcija 21: tabele, svih 50 pitanja, dova i offline nastavak',async({page,context})=>{
  await page.goto('/?lekcija=posljedice-grijesenja');
  await page.locator('#resume').click();await expect(page.locator('#counter')).toContainText('1 / 50');
  await page.locator('#notesMode').click();await expect(page.locator('.lesson-table')).toHaveCount(2);
  await expect(page.locator('.lesson-table tbody tr')).toHaveCount(10);
  await page.locator('#quizMode').click();await expect(page.locator('#numbers button')).toHaveCount(50);
  for(let i=0;i<50;i++){
    const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);
    await page.locator(`#options input[value="${correct}"]`).check();
    if(i<49)await page.locator('#next').click();
  }
  await page.locator('#finish').click();await expect(page.locator('#score')).toHaveText('50 / 50');
  await page.locator('#practiceMode').click();await expect(page.locator('#exerciseSelect button')).toHaveCount(33);
  await page.locator('#clozeMode').click();await page.locator('#clozeSelect').selectOption('9');
  await expect(page.locator('.cloze-gap')).toHaveCount(15);
  await page.locator('#revealCloze').click();await expect(page.locator('#clozeProgress')).toContainText('0 / 33');
  await page.evaluate(async()=>{await saveProgress();await navigator.serviceWorker.ready});
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);await page.reload();await page.locator('#resume').click();
  await expect(page.locator('#clozeTitle')).toContainText('Dova · cijeli tekst');
  await expect(page.locator('#clozeSolution')).toContainText('srcima');
});
