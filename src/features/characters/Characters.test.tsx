import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Wardrobe } from '../costumes/Wardrobe'
import { RiverMap } from '../river/RiverMap'
import { setHomeLanguage, translateTo } from '../river/useHomeLanguage'
import { getVoiceLines } from '../voice/voiceLines'
import { retell } from './characters'
import { setCharacter } from './useCharacter'

const reset = () =>
  act(() => {
    setCharacter('panda')
    setHomeLanguage('')
  })

describe('characters', () => {
  beforeEach(() => {
    window.localStorage.clear()
    reset()
  })
  afterEach(reset)

  it('tell the same story with their own name', () => {
    expect(
      retell('turtle', 'Panda saw it himself. So he already knows it.', 'en'),
    ).toBe('Turtle saw it herself. So she already knows it.')
    expect(
      retell('turtle', 'Panda beginnt seine PYPx. Sein Thema ist gut.', 'de'),
    ).toBe('Schildi beginnt ihre PYPx. Ihr Thema ist gut.')
    expect(retell('turtle', '熊猫知道其他的事，他很开心。', 'zh-Hans')).toBe(
      '海龟知道其他的事，她很开心。',
    )
    expect(retell('turtle', 'He is my friend.', 'en')).toBe('He is my friend.')
    expect(retell('panda', 'Panda is here.', 'en')).toBe('Panda is here.')
  })

  it('find the home-language line for their own words', () => {
    expect(translateTo('ko', 'What should Turtle do?', 'turtle')).toBe(
      '거북이는 무엇을 해야 할까요?',
    )
  })

  it('are never mixed in one spoken line', () => {
    for (const { text } of getVoiceLines())
      expect(/panda|熊猫|판다/i.test(text) && /Turtle|Schildi/.test(text)).toBe(
        false,
      )
  })

  it('can be chosen, and the whole game uses the choice', async () => {
    const user = userEvent.setup()
    act(() => setHomeLanguage('de'))
    const { unmount } = render(<Wardrobe />, { wrapper: MemoryRouter })
    await user.click(screen.getByRole('button', { name: /turtle schildi/i }))
    expect(
      screen.getByRole('button', { name: /turtle schildi/i }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Panda Panda' })).toBeVisible()
    expect(screen.getByText('Turtle’s costumes')).toBeInTheDocument()
    expect(screen.getByText('Schildis Kostüme')).toBeInTheDocument()
    expect(screen.getByText('Super Turtle')).toBeInTheDocument()
    unmount()

    render(<RiverMap />, { wrapper: MemoryRouter })
    expect(
      screen.getByText('Help Turtle share what she knows and wonders.'),
    ).toBeInTheDocument()
    expect(screen.getByText(/Hilf Schildi zu sagen/)).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/Panda/)
    expect(window.localStorage.getItem('ib-quest:character:v1')).toBe('turtle')
  })
})
