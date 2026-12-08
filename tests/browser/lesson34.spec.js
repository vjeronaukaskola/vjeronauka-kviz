const {test,expect}=require('@playwright/test');
test('Završna lekcija: pitanja, dova, 16 vježbi i offline nastavak',async({page,context})=>{
 await page.goto('/?lekcija=ibadet-u-odabranim-danima-i-nocima');await page.locator('#resume').click();
 await expect(page.locator('#numbers button')).toHaveCount(40);await page.locator('#numbers button').last().click();
 const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);
 await page.locator(`#options input[value="${correct}"]`).check();await page.locator('#finish').click();
 await expect(page.locator('#summary')).toContainText('Tačno 1, netačno 0, neodgovoreno 39');
 await page.locator('#notesMode').click();await expect(page.locator('#notesContent')).toContainText('Arapski tekst nije štampan u ovom odlomku.');
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.locator('#practiceMode').click();await expect(page.locator('#exerciseSelect button')).toHaveCount(16);
 await page.locator('#clozeMode').click();await expect(page.locator('#clozeSelect option')).toHaveCount(16);
 await page.locator('#clozeSelect').selectOption('8');await expect(page.locator('.cloze-gap')).toHaveCount(15);
 await page.locator('#clozeSelect').selectOption('13');await expect(page.locator('.cloze-gap')).toHaveCount(7);await page.locator('#clozeBank button').first().click();
 await page.evaluate(async()=>{await saveProgress();await navigator.serviceWorker.ready});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);await page.reload();await page.locator('#resume').click();
 await expect(page.locator('#clozeTitle')).toContainText('Dova u Noći kadr');await expect(page.locator('#clozeInput0')).not.toHaveText('Odaberi riječ');
 await page.locator('#clozeSelect').selectOption('10');await expect(page.locator('.cloze-gap')).toHaveCount(3);
});
