const {test,expect}=require('@playwright/test');
test('Greške svih lekcija se ispravljaju i statistika ne broji prazne odgovore',async({page})=>{
  await page.goto('/');await page.locator('#resume').click();
  for(const lesson of [0,1]){
    if(lesson){await page.locator('#lessonSelect').selectOption(String(lesson));await page.locator('#quizMode').click()}
    const wrong=await page.evaluate(()=>(quizQuestions()[0].correct+1)%4);
    await page.locator(`#options input[value="${wrong}"]`).check();await page.locator('#finish').click();
    await expect(page.locator('#summary')).toContainText('netačno 1');
    await expect(page.locator('#dashboardHistory')).not.toBeVisible();
  }
  await page.locator('#logout').click();await expect(page.locator('#dashboardHistory')).toContainText('Još nema');
  page.on('dialog',d=>d.accept());await page.locator('#dashboardWrong').click();
  for(let i=0;i<2;i++){
    await expect(page.locator('#counter')).toContainText('1 / 1');
    const correct=await page.evaluate(()=>quizQuestions()[0].correct);
    await page.locator(`#options input[value="${correct}"]`).check();await page.locator('#finish').click();
    await expect(page.locator('#score')).toHaveText('1 / 1');await page.locator('#nextWrongLesson').click();
  }
  await expect(page.locator('#dashboardWrong')).toBeDisabled();
  await expect(page.locator('#dashboardLessons button').first()).toContainText('Netačno: 0');
});

test('Nasumični pokušaj čuva raspored i odgovore nakon osvježavanja',async({page})=>{
  await page.goto('/');await page.locator('#resume').click();await page.locator('#randomQuiz').click();
  const correct=await page.evaluate(()=>quizQuestions()[0].correct);
  await page.locator(`#options input[value="${correct}"]`).check();await page.locator('#checkAnswer').click();await page.locator('#next').click();
  const before=await page.evaluate(async()=>{await saveProgress();return JSON.parse(JSON.stringify(state()))});
  await page.reload();await page.locator('#resume').click();
  const after=await page.evaluate(()=>JSON.parse(JSON.stringify(state())));
  expect(after).toEqual(before);await page.locator('#finish').click();
  await expect(page.locator('#summary')).toContainText('Tačno 1, netačno 0, neodgovoreno 29');
});
