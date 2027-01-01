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

test('PYPX read-aloud supports individual text and audio controls', async ({ page }) => {
  await page.addInitScript(() => {
    const data = () => document.documentElement.dataset
    let active: SpeechSynthesisUtterance | null = null
    let paused = false
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        get paused() {
          return paused
        },
        getVoices: () => [],
        speak: (utterance: SpeechSynthesisUtterance) => {
          active = utterance
          data().speechText = utterance.text
          data().speechLang = utterance.lang
          data().speechState = 'playing'
          data().speechCount = String(Number(data().speechCount || '0') + 1)
        },
        cancel: () => {
          active?.dispatchEvent(new Event('error'))
          active = null
          data().speechState = 'stopped'
        },
        pause: () => {
          paused = true
          data().speechState = 'paused'
        },
        resume: () => {
          paused = false
          data().speechState = active ? 'playing' : 'stopped'
        },
      },
    })
    document.addEventListener('speech-test-end', () => {
      active?.dispatchEvent(new Event('end'))
      active = null
      data().speechState = 'stopped'
    })
  })

  await page.goto('/pypx/')
  const root = page.locator('html')
  const pause = page.locator('#pause-audio')
  const stop = page.locator('#stop-audio')
  const mute = page.locator('#mute-audio')
  const description = page.locator('#stage-description')
  const example = page.locator('#example-content')
  const speaker = description.locator('.speak-text')

  await expect(pause).toBeDisabled()
  await expect(stop).toBeDisabled()
  await expect(root).not.toHaveAttribute('data-speech-count', /.+/)
  await expect(page.locator('#speak')).toHaveCount(0)
  await expect(page.locator('main p:not(.eyebrow):not(#progress)')).toHaveCount(
    await page.locator('main p > .speak-text').count(),
  )
  await speaker.click()
  const descriptionText = (await description.textContent())?.trim() ?? ''
  await expect(root).toHaveAttribute('data-speech-text', descriptionText)
  await expect(root).toHaveAttribute('data-speech-lang', 'en-US')
  await expect(root).toHaveAttribute('data-speech-count', '1')
  await expect(speaker).toHaveClass(/is-current/)

  await pause.click()
  await expect(root).toHaveAttribute('data-speech-state', 'paused')
  await expect(pause).toContainText('Resume')
  await pause.click()
  await expect(root).toHaveAttribute('data-speech-state', 'playing')
  await speaker.click()
  await expect(root).toHaveAttribute('data-speech-state', 'paused')
  await speaker.click()
  await expect(root).toHaveAttribute('data-speech-state', 'playing')

  await example.locator('.speak-text').click()
  const exampleText = (await example.textContent())?.trim() ?? ''
  await expect(root).toHaveAttribute('data-speech-text', exampleText)
  await expect(root).toHaveAttribute('data-speech-count', '2')
  await expect(speaker).not.toHaveClass(/is-current/)
  await page.evaluate(() => document.dispatchEvent(new Event('speech-test-end')))
  await expect(stop).toBeDisabled()
  await expect(pause).toBeDisabled()

  await speaker.click()
  await pause.click()
  await stop.click()
  await expect(root).toHaveAttribute('data-speech-state', 'stopped')
  await expect(pause).toBeDisabled()

  await speaker.click()
  await mute.click()
  await expect(root).toHaveAttribute('data-speech-state', 'stopped')
  await expect(mute).toContainText('Unmute audio')
  await expect(speaker).toBeDisabled()
  await expect(page.locator('.speak-word').first()).toBeDisabled()
  await page.locator('#lang').selectOption('zh')
  await expect(speaker).toBeDisabled()
  await expect(root).toHaveAttribute('data-speech-count', '4')
  await mute.click()
  await expect(root).toHaveAttribute('data-speech-count', '4')
  await speaker.click()
  await expect(root).toHaveAttribute('data-speech-lang', 'zh-CN')
  await page.locator('#frames .frame > div').first().locator('.speak-text').click()
  await expect(root).toHaveAttribute('data-speech-lang', 'en-US')
  await page.locator('#next').click()
  await expect(root).toHaveAttribute('data-speech-state', 'stopped')
  await expect(stop).toBeDisabled()
})
