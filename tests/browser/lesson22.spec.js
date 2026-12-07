const {test,expect}=require('@playwright/test');
test('Moralnost u životu: 40 pitanja, tabela, dova i sačuvani izbor',async({page})=>{
  await page.goto('/?lekcija=moralnost-u-zivotu');await page.locator('#resume').click();
  await expect(page.locator('#numbers button')).toHaveCount(40);
  await page.locator('#numbers button').last().click();await expect(page.locator('#counter')).toContainText('40 / 40');
  const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);
  await page.locator(`#options input[value="${correct}"]`).check();await page.locator('#finish').click();
  await expect(page.locator('#summary')).toContainText('Tačno 1, netačno 0, neodgovoreno 39');
  await page.locator('#notesMode').click();await expect(page.locator('.lesson-table tbody tr')).toHaveCount(4);
  await page.locator('#practiceMode').click();await expect(page.locator('#exerciseSelect button')).toHaveCount(16);
  await page.locator('#clozeMode').click();await page.locator('#clozeSelect').selectOption('15');
  await expect(page.locator('.cloze-gap')).toHaveCount(9);
  await page.locator('#clozeBank button').first().click();await page.evaluate(()=>saveProgress());
  await page.reload();await page.locator('#resume').click();await expect(page.locator('#clozeTitle')).toContainText('Dova za zaštitu');
  await expect(page.locator('#clozeInput0')).not.toHaveText('Odaberi riječ');
});
