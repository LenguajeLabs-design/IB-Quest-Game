import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { MusicButton } from './MusicButton'
import { bars } from './tune'

it('remembers when a player turns the music off', async () => {
  const user = userEvent.setup()
  render(<MusicButton />)
  const button = screen.getByRole('button', { name: 'Music', pressed: true })

  await user.click(button)
  expect(button).toHaveAttribute('aria-pressed', 'false')
  expect(window.localStorage.getItem('ib-quest:music:v1')).toBe('off')

  await user.click(button)
  expect(button).toHaveAttribute('aria-pressed', 'true')
})

it('has eight steps in every bar of the tune', () => {
  expect(bars.every(({ melody }) => melody.length === 8)).toBe(true)
})
