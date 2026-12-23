import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from './router'

const renderApp = (entry = '/') =>
  render(
    <RouterProvider
      router={createMemoryRouter(routes, { initialEntries: [entry] })}
    />,
  )

describe('IB Quest app shell', () => {
  beforeEach(() => window.localStorage.clear())

  it('opens every place on the map and suggests what to play first', () => {
    renderApp()
    expect(
      screen.getByRole('heading', { name: /where will your curiosity lead/i }),
    ).toBeInTheDocument()

    const map = screen.getByRole('navigation', { name: /learning regions/i })
    expect(
      within(map)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(['/river', '/places/peaks', '/places/lab', '/places/compass'])
    expect(screen.getByRole('link', { name: /let’s go/i })).toHaveAttribute(
      'href',
      '/river/tuning-in',
    )
  })

  it.each([
    ['Games', 'Panda’s Arcade'],
    ['My Words', 'My Words'],
    ['Costumes', 'Panda’s costumes'],
    ['My Journey', 'My Journey'],
  ])('has a real page behind the %s button', async (label, heading) => {
    renderApp()
    const menu = screen.getByRole('navigation', { name: /quest navigation/i })
    await userEvent
      .setup()
      .click(within(menu).getByRole('link', { name: label }))
    expect(
      screen.getByRole('heading', { level: 1, name: heading }),
    ).toBeInTheDocument()
  })

  it('moves to the page content from the skip link', async () => {
    renderApp('/words')
    await userEvent.setup().click(screen.getByText('Skip to content'))
    expect(screen.getByRole('main')).toHaveFocus()
    expect(
      screen.getByRole('heading', { level: 1, name: 'My Words' }),
    ).toBeInTheDocument()
  })

  it.each(['/nope', '/mission/nope', '/places/nope', '/places/peaks/nope'])(
    'shows a way back from %s',
    (path) => {
      renderApp(path)
      expect(screen.getByText('Trail not found')).toBeInTheDocument()
      expect(
        screen.getByRole('link', { name: /back to the map/i }),
      ).toHaveAttribute('href', '/')
    },
  )

  it('can change page when scrolling returns a promise', async () => {
    const scrollTo = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation((() => Promise.resolve()) as never)
    renderApp()
    await userEvent
      .setup()
      .click(screen.getByRole('link', { name: 'My Words' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'My Words' }),
    ).toBeInTheDocument()
    scrollTo.mockRestore()
  })

  it('keeps old links to the games working', () => {
    renderApp('/river/games/river-hop')
    expect(
      screen.getByRole('heading', { name: 'River Hop' }),
    ).toBeInTheDocument()
  })
})
