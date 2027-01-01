import { expect, test } from '@playwright/test'

test('PYPX Discovery supports all stages and languages', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/pypx/')
  await expect(page.locator('#stage-title')).toHaveText('Tune in')
  await expect(page.locator('.stage')).toHaveCount(6)
  const gameLink = page.locator('a.game-link')
  await expect(gameLink).toHaveText('Play IB Quest Game')
  await expect(gameLink).toHaveAttribute(
    'href',
    'https://lenguajelabs-design.github.io/IB-Quest-Game/',
  )

  for (const language of ['en', 'zh', 'ko', 'de']) {
    await page.locator('#lang').selectOption(language)
    await expect(gameLink).toBeVisible()
    for (let i = 0; i < 6; i += 1) {
      await page.locator('.stage').nth(i).click()
      await expect(page.locator('#tasks li')).toHaveCount(3)
      await expect(page.locator('.vocab-item')).toHaveCount(4)
      await expect(page.locator('#stage-title')).not.toBeEmpty()
      for (let j = 0; j < 3; j += 1) {
        await page.locator('#example-tabs button').nth(j).click()
        await expect(page.locator('#example-content')).not.toBeEmpty()
      }
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth
      })
      expect(hasOverflow).toBe(false)
    }
  }

  await page.locator('#lang').selectOption('en')
  await page.locator('.stage').first().click()
  await page.locator('#complete').click()
  await expect(page.locator('#progress')).toContainText('1 / 6')
  await page.locator('#next').click()
  await expect(page.locator('#stage-title')).toHaveText('Find out')
  await expect(page.locator('.mission')).toHaveCount(5)
  const pdf = await page.request.get('/pypx/assets/field-guide.pdf')
  expect(pdf.ok()).toBe(true)
  expect((await pdf.body()).subarray(0, 4).toString()).toBe('%PDF')
  expect(errors).toEqual([])
})
