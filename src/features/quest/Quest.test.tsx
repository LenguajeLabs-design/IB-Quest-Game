import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from '../../app/router'
import { places } from '../../content/places'
import { PlaceContentSchema } from '../../content/schemas/places'
import { earnedCostumes } from '../costumes/costumes'
import { resetCostumes } from '../costumes/useCostume'
import { loadStars } from '../games/gameStars'
import { getAdventures, getNextAdventure } from '../journey/adventures'
import { collectedWords, wordTotal } from '../words/wordSets'

const renderAt = (entry: string) =>
  render(
    <RouterProvider
      router={createMemoryRouter(routes, { initialEntries: [entry] })}
    />,
  )

const trails = places.flatMap((place) =>
  place.trails.map((trail) => ({ place, trail, name: trail.name })),
)

async function meetTheWords(user: ReturnType<typeof userEvent.setup>) {
  while (screen.queryByText('Next word'))
    await user.click(screen.getByText('Next word'))
  await user.click(screen.getByText('I am ready to play'))
}

/** Answers the question on the screen, after some wrong choices if asked. */
async function answer(
  user: ReturnType<typeof userEvent.setup>,
  words: (typeof trails)[number]['trail']['words'],
  wrongFirst = false,
) {
  const word = words.find(({ clue }) => screen.queryByText(clue))
  if (!word) throw new Error('No story is showing.')
  const choices = screen
    .getAllByRole('button')
    .filter((button) => button.hasAttribute('aria-pressed'))
    .filter((button) => !/music/i.test(button.getAttribute('aria-label') ?? ''))
  expect(choices).toHaveLength(3)
  if (wrongFirst) {
    const wrong = choices.find(
      (choice) => !within(choice).queryByText(word.word),
    )
    await user.click(wrong as HTMLElement)
    expect(screen.getByText('Try again.')).toBeInTheDocument()
  }
  const right = choices.find((choice) => within(choice).queryByText(word.word))
  await user.click(right as HTMLElement)
  await user.click(screen.getByText('Keep going'))
}

describe('places', () => {
  beforeEach(() => {
    window.localStorage.clear()
    resetCostumes()
  })

  it.each(trails)('wins $name with no mistakes', async ({ place, trail }) => {
    const user = userEvent.setup()
    renderAt(`/places/${place.id}`)
    await user.click(screen.getByRole('link', { name: new RegExp(trail.name) }))
    await meetTheWords(user)
    for (let turn = 0; turn < trail.words.length; turn += 1)
      await answer(user, trail.words)

    expect(screen.getByText('You found every word!')).toBeInTheDocument()
    expect(loadStars()).toEqual({ [trail.id]: 3 })
    expect([...collectedWords()]).toEqual(trail.words.map(({ id }) => id))
  })

  it('brings a missed word back and gives two stars', async () => {
    const user = userEvent.setup()
    const { words } = places[1]!.trails[0]!
    renderAt('/places/lab/lab-1')
    await meetTheWords(user)
    await answer(user, words, true)
    for (let turn = 0; turn < words.length; turn += 1) await answer(user, words)

    expect(screen.getByText('Remember these:')).toBeInTheDocument()
    expect(loadStars()).toEqual({ 'lab-1': 2 })
    expect(earnedCostumes()).toEqual(['explorer', 'inventor'])
    expect(screen.getByText('New costume!')).toBeInTheDocument()
  })

  it('does not allow a story that gives the answer away', () => {
    const place = structuredClone(places[0]!)
    place.trails[0]!.words[0]!.clue = 'Leo is an inquirer.'
    expect(PlaceContentSchema.safeParse(place).success).toBe(false)
  })
})

describe('collecting and the passport', () => {
  beforeEach(() => window.localStorage.clear())

  it('has a stamp for everything, and always knows what is next', () => {
    const paths = new Set<string>()
    for (const { id } of getAdventures()) expect(id).not.toBe('')
    expect(getNextAdventure()).toMatchObject({ path: '/river/tuning-in' })

    const done = ['tuning-in', 'lines-of-inquiry', 'sorting-out']
    window.localStorage.setItem(
      'ib-quest:river:v1',
      JSON.stringify({
        completed: done,
        steps: {},
        challengeBest: 8,
        strays: { completed: done, steps: {} },
      }),
    )
    const stars: Record<string, number> = {}
    for (let turn = 0; turn < 20; turn += 1) {
      const next = getAdventures().find((item) => !item.done)
      if (!next) break
      paths.add(getNextAdventure().path)
      stars[next.id] = 1
      window.localStorage.setItem('ib-quest:games:v1', JSON.stringify(stars))
    }
    expect(paths.size).toBe(10)
    expect(getNextAdventure().text).toMatch(/every stamp/i)
    expect(collectedWords().size).toBe(wordTotal)
  })

  it('shows collected words, and which place teaches the others', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(
      'ib-quest:games:v1',
      JSON.stringify({ 'compass-1': 3 }),
    )
    renderAt('/words')
    await user.click(screen.getByRole('button', { name: /big ideas/i }))
    expect(screen.getAllByText('Collected')).toHaveLength(4)
    expect(
      screen.getByRole('link', { name: 'Play to collect' }),
    ).toHaveAttribute('href', '/places/compass')
    await user.click(screen.getByRole('button', { name: /causation/i }))
  })

  it('clears every kind of progress for a new player', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(
      'ib-quest:river:v1',
      JSON.stringify({ completed: ['tuning-in'], steps: {} }),
    )
    window.localStorage.setItem(
      'ib-quest:games:v1',
      JSON.stringify({ 'peaks-1': 3 }),
    )
    renderAt('/journey')
    expect(screen.getAllByText('Stamped')).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'New player' }))
    await user.click(screen.getByRole('button', { name: 'Yes, start again' }))
    expect(screen.queryByText('Stamped')).toBeNull()
    expect(loadStars()).toEqual({})
    expect(collectedWords().size).toBe(0)
  })
})
