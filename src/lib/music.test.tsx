import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { MusicButton } from './MusicButton'
import { bars, createRoom, playBar } from './tune'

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

it('gives every note of the tune a start, an end and a real pitch', () => {
  const numbers: number[] = []
  const starts: number[] = []
  const parameter = () => ({
    set value(value: number) {
      numbers.push(value)
    },
    linearRampToValueAtTime: (...values: number[]) => numbers.push(...values),
    exponentialRampToValueAtTime: (...values: number[]) =>
      numbers.push(...values),
    setValueAtTime: (...values: number[]) => numbers.push(...values),
  })
  const node = () => ({
    connect: <T,>(target: T) => target,
    frequency: parameter(),
    gain: parameter(),
    start: (time: number) => starts.push(time),
    stop: (time: number) => numbers.push(time),
  })
  const context = {
    sampleRate: 100,
    createBuffer: () => ({ getChannelData: () => new Float32Array(240) }),
    createConvolver: node,
    createGain: vi.fn(node),
    createOscillator: node,
  } as unknown as BaseAudioContext

  const room = createRoom(context, node() as unknown as AudioNode)
  bars.forEach((_, index) => playBar(context, room, index, index * 3))
  expect(starts.length).toBeGreaterThan(500)
  expect(numbers.every(Number.isFinite)).toBe(true)
})
