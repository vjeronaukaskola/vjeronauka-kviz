const {test,expect}=require('@playwright/test');

for (const width of [320, 390, 768, 1280]) {
  test(`Dugme Početna ostaje dostupno na širini ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height:900});
    await page.goto('/');
    await page.locator('#resume').click();
    for (const board of [false, true]) {
      if (board) await page.locator('#boardToggle').click();
      for (const mode of ['quizMode', 'notesMode', 'practiceMode', 'clozeMode']) {
        await page.locator('#' + mode).click();
        const button = page.locator('#logout');
        await button.scrollIntoViewIfNeeded();
        const bounds = await button.boundingBox();
        expect(bounds.x).toBeGreaterThanOrEqual(0);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
        await button.click();
        await expect(page.locator('#dashboardStats')).toBeVisible();
        await page.locator('#resume').click();
      }
    }
  });
}
test('Kviz, bodovanje, nastavak, greške i historija',async({page})=>{await page.goto('/');await expect(page.locator('#dashboardStats')).toContainText('0 / 1393');await page.locator('#resume').click();await expect(page.locator('#counter')).toContainText('Pitanje 1');const correct=await page.evaluate(()=>lessons[0].questions[0].correct);await page.locator('#options input').nth((correct+1)%4).check();await page.locator('#checkAnswer').click();await expect(page.locator('#answerFeedback')).toContainText('Netačno');await page.locator('#next').click();await expect(page.locator('#counter')).toContainText('Pitanje 2');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vjeronauka-kviz-v2')||'{}').lessons?.[lessons[0].id]?.position)).toBe(1);await page.reload();await page.locator('#resume').click();await expect(page.locator('#counter')).toContainText('Pitanje 2');page.on('dialog',d=>d.accept());await page.locator('#retryWrong').click();await expect(page.locator('#counter')).toContainText('1 / 1');const original=await page.evaluate(()=>{const q=quizQuestions()[0];return q.correct});await page.locator('#options input[value="'+original+'"]').check();await page.locator('#finish').click();await expect(page.locator('#score')).toHaveText('1 / 1');await page.locator('#logout').click();await expect(page.locator('#dashboardHistory')).toContainText('1/1');});
test('Pametna tabla, slaganje, dopunjavanje, izvoz',async({page})=>{await page.goto('/');await page.locator('#boardToggle').click();await expect(page.locator('html')).toHaveClass(/board-mode/);await page.locator('#resume').click();await page.locator('#practiceMode').click();await page.locator('#pieceBank button').first().click();await expect(page.locator('#pieceAnswer button')).toHaveCount(1);await page.locator('#clozeMode').click();await page.locator('#clozeBank button').first().click();await expect(page.locator('#clozeInput0')).not.toHaveText('Odaberi riječ');await page.locator('#logout').click();const d=page.waitForEvent('download');await page.locator('#exportProgress').click();expect((await d).suggestedFilename()).toBe('vjeronauka-napredak.json');});
test('Offline nakon instalacije service workera',async({page,context})=>{await page.goto('/');await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);await context.setOffline(true);await page.reload();await expect(page.locator('#dashboardStats')).toContainText('0 / 1393');await page.locator('#resume').click();await expect(page.locator('#question')).not.toBeEmpty();});
test('Uvoz neispravnog JSON-a ne mijenja napredak',async({page})=>{await page.goto('/');await page.locator('#importProgress').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"version":99}')});await expect(page.locator('#progressNotice')).toContainText('Uvoz nije uspio');await expect(page.locator('#dashboardStats')).toContainText('0 / 1393');});
