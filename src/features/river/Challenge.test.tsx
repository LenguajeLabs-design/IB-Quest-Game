import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { Challenge } from './Challenge'
import { challengeWords, makeRound } from './challengeRounds'
import { RiverMap } from './RiverMap'

function renderAt(entry: string) {
  return render(
    <RouterProvider
      router={createMemoryRouter(
        [
          { path: '/river', element: <RiverMap /> },
          { path: '/river/challenge', element: <Challenge /> },
        ],
        { initialEntries: [entry] },
      )}
    />,
  )
}

/** Reads the teacher's words from the screen and finds which word was meant. */
async function readQuestion(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'Show the words' }))
  const word = challengeWords.find(({ teacherSays }) =>
    teacherSays.some((text) => screen.queryByText(`“${text}”`)),
  )
  if (!word) throw new Error('No teacher sentence is showing.')
  return word
}

describe('What did my teacher mean?', () => {
  beforeEach(() => window.localStorage.clear())

  it('hides the words first and gives a full score for no mistakes', async () => {
    const user = userEvent.setup()
    renderAt('/river/challenge')
    expect(screen.getByText('Listen to your teacher')).toBeInTheDocument()

    for (let turn = 0; turn < challengeWords.length; turn += 1) {
      const word = await readQuestion(user)
      await user.click(screen.getByRole('button', { name: word.action }))
      await user.click(screen.getByText(/next question|see my stars/i))
    }

    expect(
      screen.getByText('You understood every word the first time!'),
    ).toBeInTheDocument()
    expect(window.localStorage.getItem('ib-quest:river:v1')).toContain(
      '"challengeBest":8',
    )
  })

  it('brings a missed word back and lists it to practise', async () => {
    const user = userEvent.setup()
    renderAt('/river/challenge')

    const missed = await readQuestion(user)
    const wrong = challengeWords.find(
      ({ action, id }) =>
        id !== missed.id && screen.queryByRole('button', { name: action }),
    )
    await user.click(screen.getByRole('button', { name: wrong?.action ?? '' }))
    expect(
      screen.getByText(`That matches “${wrong?.word}”. Listen again.`),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: missed.action }))
    await user.click(screen.getByText('Next question'))

    const asked: string[] = []
    while (screen.queryByText('What should you do?')) {
      const word = await readQuestion(user)
      asked.push(word.id)
      await user.click(screen.getByRole('button', { name: word.action }))
      await user.click(screen.getByText(/next question|see my stars/i))
    }

    expect(asked.at(-1)).toBe(missed.id)
    expect(asked).toHaveLength(challengeWords.length)
    expect(
      screen.getByRole('button', { name: `Hear ${missed.word}` }),
    ).toBeInTheDocument()
  })

  it('always offers one right answer and two different wrong ones', () => {
    for (const word of challengeWords) {
      const { options, teacherSays } = makeRound(word)
      expect(options.filter(({ correct }) => correct)).toHaveLength(1)
      expect(new Set(options.map(({ id }) => id)).size).toBe(3)
      expect(word.teacherSays).toContain(teacherSays)
    }
  })

  it('keeps progress saved before the challenge existed', () => {
    window.localStorage.setItem(
      'ib-quest:river:v1',
      JSON.stringify({
        completed: ['tuning-in', 'lines-of-inquiry', 'sorting-out'],
        steps: {},
      }),
    )
    renderAt('/river')
    expect(screen.getByText('My sorted notes')).toBeInTheDocument()
    expect(
      screen.getByText('You finished the stops! Now try the big challenge.'),
    ).toBeInTheDocument()
  })
})
