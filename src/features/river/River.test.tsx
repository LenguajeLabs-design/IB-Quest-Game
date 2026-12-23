import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { riverTopics } from '../../content/river'
import { RiverMap } from './RiverMap'
import { RiverStop } from './RiverStop'
import { setTopic } from './useRiver'

function renderRiver(entry: string) {
  return render(
    <RouterProvider
      router={createMemoryRouter(
        [
          { path: '/river', element: <RiverMap /> },
          { path: '/river/:stopId', element: <RiverStop /> },
        ],
        { initialEntries: [entry] },
      )}
    />,
  )
}

describe('Inquiry River', () => {
  beforeEach(() => {
    window.localStorage.clear()
    act(() => setTopic('ocean'))
  })

  it.each(
    riverTopics.flatMap(({ stops, topic }) =>
      stops.map((stop) => ({ ...stop, topic })),
    ),
  )('plays $word from start to win: $topic.name', async (stop) => {
    const user = userEvent.setup()
    act(() => setTopic(stop.topic.id))
    renderRiver(`/river/${stop.id}`)

    for (const option of stop.hear.options.filter(({ correct }) => !correct)) {
      await user.click(screen.getByRole('button', { name: option.text }))
      expect(screen.getByText(option.feedback)).toBeInTheDocument()
      expect(screen.queryByText('Now help Panda do it')).toBeNull()
    }
    const answer = stop.hear.options.find(({ correct }) => correct)
    await user.click(screen.getByRole('button', { name: answer?.text ?? '' }))
    await user.click(screen.getByText('Now help Panda do it'))

    for (const card of stop.sort.cards) {
      const wrong = stop.sort.buckets.find(({ id }) => id !== card.bucketId)
      const right = stop.sort.buckets.find(({ id }) => id === card.bucketId)
      await user.click(screen.getByRole('button', { name: wrong?.label ?? '' }))
      expect(screen.getByText('Try again.')).toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: right?.label ?? '' }))
    }
    await user.click(screen.getByText('Now you say it'))

    for (const part of stop.say.parts) {
      expect(screen.queryByText('I said it!')).toBeNull()
      const choice = part.options.find(({ correct }) => correct)
      await user.click(screen.getByRole('button', { name: choice?.text ?? '' }))
    }
    await user.click(screen.getByText('I said it!'))

    expect(
      screen.getByRole('heading', { name: `You know “${stop.word}”!` }),
    ).toHaveFocus()
    expect(screen.getByText(stop.display.title)).toBeInTheDocument()
  })

  it('resumes a half-finished stop after the page reloads', async () => {
    const user = userEvent.setup()
    const { unmount } = renderRiver('/river/tuning-in')
    await user.click(
      screen.getByRole('button', { name: 'Share what he knows and wonders' }),
    )
    await user.click(screen.getByText('Now help Panda do it'))
    unmount()

    renderRiver('/river/tuning-in')
    expect(
      screen.getByRole('heading', { name: 'Tune in with Panda' }),
    ).toBeInTheDocument()
  })

  it('shows saved work and clears it for a new player', async () => {
    window.localStorage.setItem(
      'ib-quest:river:v1',
      JSON.stringify({ completed: ['tuning-in'], steps: {} }),
    )
    const user = userEvent.setup()
    renderRiver('/river')
    expect(screen.getByText('What I know and wonder')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'New player' }))
    await user.click(screen.getByRole('button', { name: 'Yes, start again' }))
    expect(screen.queryByText('What I know and wonder')).toBeNull()
  })

  it('ignores damaged saved data and unknown stops', () => {
    window.localStorage.setItem('ib-quest:river:v1', '{broken')
    const { unmount } = renderRiver('/river')
    expect(screen.getByText('Start here')).toBeInTheDocument()
    unmount()

    renderRiver('/river/not-a-stop')
    expect(
      screen.getByRole('heading', { name: /not on the river yet/i }),
    ).toBeInTheDocument()
  })
})
