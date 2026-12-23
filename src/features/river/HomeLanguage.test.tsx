import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { riverContentTranslations } from '../../content/data/river-translations'
import {
  placeContentTranslations,
  placeUiTranslations,
} from '../../content/data/place-translations'
import { places } from '../../content/places'
import { contentRegistry, getContentCopy } from '../../content/registry'
import { homeLanguages } from '../../content/homeLanguages'
import { riverTopics } from '../../content/river'
import { homeSentence } from './homeSentence'
import { RiverStop } from './RiverStop'
import { setHomeLanguage } from './useHomeLanguage'

function collectText(value: unknown, key = ''): string[] {
  if (typeof value === 'string') {
    return ['id', 'bucketId', 'icon', 'marker', 'photo'].includes(key)
      ? []
      : [value]
  }
  if (Array.isArray(value)) return value.flatMap((item) => collectText(item))
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([name, item]) =>
      name === 'review' ? [] : collectText(item, name),
    )
  }
  return []
}

describe('home-language support', () => {
  afterEach(() => {
    act(() => setHomeLanguage(''))
    window.localStorage.clear()
  })

  it('translates every sentence and keeps no unused ones', () => {
    const english = new Set(collectText(riverTopics))
    const translated = Object.keys(riverContentTranslations)
    expect([...english].filter((text) => !translated.includes(text))).toEqual(
      [],
    )
    expect(translated.filter((text) => !english.has(text))).toEqual([])
    for (const entry of Object.values(riverContentTranslations)) {
      for (const { id } of homeLanguages) expect(entry[id].trim()).not.toBe('')
    }
  })

  it('translates every word, story and mission in the other places', () => {
    const { missions } = contentRegistry
    const keys = JSON.stringify(missions).match(/missions\.[a-z.-]+/g) ?? []
    const english = [
      ...collectText(places),
      ...keys
        .filter((key) => !/objective|reward\.title/.test(key))
        .map((key) => getContentCopy(key)),
    ].filter((text) => !['draft'].includes(text))
    const translated = { ...placeContentTranslations, ...placeUiTranslations }
    expect(english.filter((text) => !Object.hasOwn(translated, text))).toEqual(
      [],
    )
    for (const entry of Object.values(translated))
      for (const { id } of homeLanguages)
        expect(entry[id as keyof typeof entry].trim()).not.toBe('')
  })

  it('shows the chosen language under the English and remembers it', async () => {
    const user = userEvent.setup()
    render(
      <RouterProvider
        router={createMemoryRouter(
          [{ path: '/river/:stopId', element: <RiverStop /> }],
          { initialEntries: ['/river/tuning-in'] },
        )}
      />,
    )
    const picker = screen.getByLabelText('Home language')

    await user.selectOptions(picker, 'ko')
    expect(screen.getByText('판다는 무엇을 해야 할까요?')).toHaveAttribute(
      'lang',
      'ko',
    )
    expect(screen.getByText('What should Panda do?')).toBeInTheDocument()
    expect(window.localStorage.getItem('ib-quest:home-language:v1')).toBe('ko')

    await user.selectOptions(picker, '')
    expect(screen.queryByText('판다는 무엇을 해야 할까요?')).toBeNull()
  })

  it('builds sentences with the right punctuation', () => {
    const parts = [
      { starter: 'A', ending: 'b', newSentence: false },
      { starter: 'C', ending: 'd', newSentence: true },
    ]
    expect(homeSentence('de', parts)).toBe('A b. C d.')
    expect(homeSentence('zh-Hans', parts)).toBe('Ab。Cd。')
  })
})
