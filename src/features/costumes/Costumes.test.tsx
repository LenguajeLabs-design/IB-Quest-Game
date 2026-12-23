import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { placeUiTranslations } from '../../content/data/place-translations'
import { riverUiTranslations } from '../../content/data/river-translations'
import { saveStars } from '../games/gameStars'
import { RiverMap } from '../river/RiverMap'
import { setTopic } from '../river/useRiver'
import { costumes, earnedCostumes } from './costumes'
import { newCostumes, resetCostumes } from './useCostume'
import { Wardrobe } from './Wardrobe'

const show = (page: React.ReactNode) =>
  render(<MemoryRouter>{page}</MemoryRouter>)
const stops = ['tuning-in', 'lines-of-inquiry', 'sorting-out']

describe('costumes', () => {
  beforeEach(() => {
    window.localStorage.clear()
    act(resetCostumes)
  })
  afterEach(() => act(() => setTopic('ocean')))

  it('are earned with stars, topics and the challenge', () => {
    expect(earnedCostumes()).toEqual(['explorer'])
    saveStars('sky-panda', 1, 3)
    expect(newCostumes()).toEqual(['detective'])
    window.localStorage.setItem(
      'ib-quest:river:v1',
      JSON.stringify({
        completed: [],
        steps: {},
        challengeBest: 8,
        strays: { completed: stops, steps: {} },
      }),
    )
    expect(earnedCostumes()).toEqual([
      'explorer',
      'detective',
      'vet',
      'teacher',
    ])
  })

  it('can be worn from the wardrobe, and locked ones say how to win', async () => {
    const user = userEvent.setup()
    saveStars('sky-panda', 1, 3)
    show(<Wardrobe />)
    expect(screen.getByText('Win 28 stars.')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /wear/i })).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Wear it' }))
    expect(screen.getAllByRole('button', { name: /wearing it/i })).toHaveLength(
      1,
    )
    expect(newCostumes()).toEqual([])
  })

  it('have home-language text', () => {
    for (const { how, name } of costumes)
      for (const text of [how, name])
        expect({
          ...riverUiTranslations,
          ...placeUiTranslations,
        }).toHaveProperty([text])
  })
})

describe('topics', () => {
  beforeEach(() => window.localStorage.clear())
  afterEach(() => act(() => setTopic('ocean')))

  it('keep their own progress, and older saves belong to the ocean', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(
      'ib-quest:river:v1',
      JSON.stringify({ completed: stops, steps: {} }),
    )
    show(<RiverMap />)
    expect(screen.getByText('My sorted notes')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /stray animals/i }))
    expect(screen.queryByText('My sorted notes')).toBeNull()
    expect(screen.getByText('Start here')).toBeInTheDocument()
    expect(window.localStorage.getItem('ib-quest:topic:v1')).toBe('strays')
  })
})
