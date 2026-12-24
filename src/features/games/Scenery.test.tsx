import { characters } from '../characters/characters'
import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Diorama, type Act } from './Diorama'
import { dice, getSprite, keepSprites } from './paper'
import {
  drawBolt,
  drawCloud,
  drawStone,
  drawWorld,
  type World,
} from './scenery'
import { WinScene } from './WinScene'

const worlds: World[] = ['lanterns', 'reef', 'river', 'rooftops', 'sky']
let numbers: number[] = []
let calls: string[] = []

/** Accepts every drawing call, and remembers its name and its numbers. */
function recorder() {
  return new Proxy({} as Record<string | symbol, unknown>, {
    get: (target, name) =>
      name in target
        ? target[name]
        : name === 'canvas'
          ? { width: 10, height: 10 }
          : (...values: unknown[]) => {
              calls.push(String(name))
              numbers.push(
                ...values.filter((value) => typeof value === 'number'),
              )
              return {
                addColorStop: () => undefined,
                data: new Uint8ClampedArray(8),
              }
            },
  })
}

describe('paper scenery', () => {
  const ctx = recorder() as unknown as CanvasRenderingContext2D

  beforeEach(() => {
    numbers = []
    calls = []
    keepSprites('nothing')
    vi.stubGlobal(
      'Path2D',
      class {
        constructor() {
          return recorder()
        }
      },
    )
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => recorder() as never,
    )
    vi.spyOn(HTMLCanvasElement.prototype, 'clientWidth', 'get').mockReturnValue(
      900,
    )
    vi.spyOn(
      HTMLCanvasElement.prototype,
      'clientHeight',
      'get',
    ).mockReturnValue(400)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it.each(worlds)('draws %s with real numbers at every width', (world) => {
    for (const width of [360, 900, 1500]) {
      drawWorld(ctx, world, width, { travel: 1300 })
      drawWorld(ctx, world, width, { front: true })
    }
    expect(calls).toContain('drawImage')
    expect(numbers.length).toBeGreaterThan(500)
    expect(numbers.every(Number.isFinite)).toBe(true)
  })

  it('draws small pieces, and keeps them to use again', () => {
    const draw = vi.fn()
    const first = getSprite('piece', 10, 10, draw)
    expect(getSprite('piece', 10, 10, draw)).toBe(first)
    expect(draw).toHaveBeenCalledTimes(1)

    drawCloud(ctx, 1, 2, 1)
    drawCloud(ctx, 1, 2, 1, true)
    drawBolt(ctx, 1, 2)
    drawStone(ctx, 100, 200, 60, 240, false)
    drawStone(ctx, 100, 200, 180, 240, true)
    expect(numbers.every(Number.isFinite)).toBe(true)
  })

  it('forgets other worlds when a game starts', () => {
    const draw = vi.fn()
    getSprite('sky/1', 10, 10, draw)
    getSprite('reef/1', 10, 10, draw)
    keepSprites('reef')
    getSprite('sky/1', 10, 10, draw)
    getSprite('reef/1', 10, 10, draw)
    expect(draw).toHaveBeenCalledTimes(3)
  })

  it('makes the same scenery every time', () => {
    const [one, two] = [dice(4), dice(4)]
    expect([one(), one(), one()]).toEqual([two(), two(), two()])
  })

  it.each(
    characters.flatMap(({ id }) =>
      (['fly', 'gulp', 'hop', 'sort', 'win'] as Act[]).map(
        (scene) => [id, scene] as const,
      ),
    ),
  )('shows %s in the %s picture', (character, scene) => {
    render(
      <Diorama
        act={scene}
        look={{ character, costume: 'explorer' }}
        ground="#fff"
        stars={2}
        still
        world="sky"
      />,
    )
    expect(calls).toContain('ellipse')
    expect(numbers.every(Number.isFinite)).toBe(true)
  })

  it('says how many stars were won, and moves', () => {
    const frames: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', (next: FrameRequestCallback) =>
      frames.push(next),
    )
    vi.stubGlobal('cancelAnimationFrame', () => undefined)
    const { unmount } = render(<WinScene stars={2} world="river" />)
    act(() => {
      for (let time = 100; time < 2000; time += 100) frames.pop()?.(time)
    })
    expect(screen.getByRole('img', { name: '2 of 3 stars' })).toBeVisible()
    expect(numbers.every(Number.isFinite)).toBe(true)
    unmount()
  })
})
