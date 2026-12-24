import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { riverUiTranslations } from '../../content/data/river-translations'
import { Arcade } from './Arcade'
import {
  idleInput,
  levels,
  type Game,
  type GameInput,
  type Paint,
} from './Game'
import { games } from './gameList'
import { GameScreen } from './GameScreen'
import { loadStars, saveStars } from './gameStars'
import { NoteGulp } from './NoteGulp'
import { riverTopics } from '../../content/river'
import { wordSets } from '../words/wordSets'
import { cycle, getNotes } from './notes'
import { RiverHop } from './RiverHop'
import { SkyPanda } from './SkyPanda'
import { TumblingNotes } from './TumblingNotes'

/** A canvas that accepts every drawing call and remembers the text. */
function fakeCanvas() {
  const written: string[] = []
  const ctx = new Proxy({} as Record<string | symbol, unknown>, {
    get: (target, name) =>
      name in target
        ? target[name]
        : name === 'measureText'
          ? (text: string) => ({ width: text.length * 8 })
          : name === 'fillText'
            ? (text: string) => written.push(text)
            : () => ({ addColorStop: () => undefined }),
  }) as unknown as CanvasRenderingContext2D
  const paint: Paint = {
    calm: false,
    look: { character: 'panda', costume: 'explorer' },
    ctx,
    font: 'sans-serif',
    home: () => undefined,
    photo: () => undefined,
  }
  return { ctx, paint, written }
}

const { lines, notes } = getNotes(riverTopics[0]!)

type Player = (game: Game, wrong: boolean) => Partial<GameInput>

/** Plays until the game ends, making `slips` wrong choices first. */
function playThrough(game: Game, player: Player, slips = 0, width = 900) {
  const { paint } = fakeCanvas()
  game.width = width
  for (let step = 0; step < 60 * 400 && !game.finished; step += 1) {
    game.step(1 / 60, {
      ...idleInput,
      ...player(game, game.mistakes < slips),
    })
    if (step % 30 === 0) game.draw(paint)
  }
  return game
}

const flyer: Player = (game, wrong) => {
  const sky = game as SkyPanda
  const lane = sky.gates.findIndex(({ id }) => (id === sky.word?.id) !== wrong)
  const goal = lane < 0 ? 250 : (lane + 0.5) * (500 / 3)
  return { held: sky.y > goal }
}

function makeHopper(): Player {
  let held = false
  return (game, wrong) => {
    const hop = game as RiverHop
    if (hop.phase !== 'aim') {
      held = false
      return {}
    }
    if (!held) {
      held = true
      return { held: true, pressed: true }
    }
    const index = hop.stones.findIndex(
      ({ hidden, step }) => !hidden && (step.id === hop.target?.id) !== wrong,
    )
    const { middle } = hop.stoneBox(index)
    if (Math.abs(hop.aimX - middle) < 12) {
      held = false
      return { released: true }
    }
    return { held: true }
  }
}

const gulper: Player = (game, wrong) => {
  const gulp = game as NoteGulp
  const target = gulp.floating.find(
    ({ note, spat, x }) =>
      !spat && x > gulp.pandaX + 40 && gulp.fits(note) !== wrong,
  )
  if (!target) return {}
  const goal = Math.min(445, Math.max(55, target.y))
  if (Math.abs(goal - gulp.y) > 15) return { keyY: Math.sign(goal - gulp.y) }
  return { held: target.x - gulp.pandaX < 300 }
}

const tumbler: Player = (game, wrong) => {
  const tumble = game as TumblingNotes
  const right = tumble.lines.findIndex(({ id }) => id === tumble.note?.bucketId)
  const goal = wrong ? (right + 1) % 3 : right
  return goal === tumble.column
    ? { tapDown: true }
    : { tapX: Math.sign(goal - tumble.column) }
}

const players: Record<string, () => Player> = {
  'sky-panda': () => flyer,
  'river-hop': makeHopper,
  'note-gulp': () => gulper,
  'tumbling-notes': () => tumbler,
}

const everyLevel = games.flatMap((info) =>
  levels.map((level) => ({ ...info, level })),
)

describe.each(everyLevel)('$name, level $level', ({ create, id, level }) => {
  const player = () => players[id]!()

  it.each(
    riverTopics.flatMap((river) =>
      [900, 344].map((width) => ({ river, topic: river.topic.name, width })),
    ),
  )('can be won without mistakes: $topic, $width wide', ({ river, width }) => {
    const game = playThrough(create(level, river, 'river'), player(), 0, width)
    expect(game.finished).toBe(true)
    expect(game.done).toBe(1)
    expect(game.mistakes).toBe(0)
    expect(game.stars).toBe(3)
    expect(game.toPractise).toEqual([])
  })

  it('can still be finished after mistakes', () => {
    const game = playThrough(
      create(level, riverTopics[1]!, 'river'),
      player(),
      2,
    )
    expect(game.finished).toBe(true)
    expect(game.mistakes).toBe(2)
    expect(game.stars).toBe(2)
    expect(game.toPractise.length).toBeGreaterThan(0)
  })
})

describe('game details', () => {
  it('asks for the cycle in order, then for the meanings', () => {
    const game = new RiverHop()
    const asked: string[] = []
    const hopper = makeHopper()
    playThrough(game, (current, wrong) => {
      const { target } = current as RiverHop
      if (target && asked.at(-1) !== target.id) asked.push(target.id)
      return hopper(current, wrong)
    })
    const order = cycle.map(({ id }) => id)
    expect(asked).toEqual([...order, ...order])
  })

  it('does not count a missed hop as a mistake', () => {
    const game = new RiverHop()
    game.step(1 / 60, { ...idleInput, held: true, pressed: true })
    game.step(1 / 60, { ...idleInput, released: true })
    for (let step = 0; step < 50; step += 1) game.step(1 / 60, idleInput)
    expect(game.feedback?.text).toMatch(/^Splash!/)
    expect(game.mistakes).toBe(0)
  })

  it('moves a falling note to the column that is tapped', () => {
    const game = new TumblingNotes()
    game.step(1 / 60, { ...idleInput, held: true, pressed: true, x: 20, y: 90 })
    expect(game.column).toBe(0)
  })

  it('clears the stones when a column is too tall', () => {
    const game = new TumblingNotes()
    const stack = () => Math.max(...game.columns.map(({ length }) => length))
    for (let step = 0; step < 60 * 60 && !game.finished; step += 1) {
      game.step(1 / 60, { ...idleInput, ...tumbler(game, true) })
      expect(stack()).toBeLessThan(5)
    }
  })

  it.each(riverTopics)(
    'has four notes for each line of inquiry: $topic.name',
    (river) => {
      const { lines, notes } = getNotes(river)
      for (const { id } of lines)
        expect(notes.filter(({ bucketId }) => bucketId === id)).toHaveLength(4)
    },
  )

  it('asks what comes before and after in level 3 of River Hop', () => {
    const game = new RiverHop(3)
    const ids = cycle.map(({ id }) => id)
    const hopper = makeHopper()
    const checked = new Set<string>()
    playThrough(game, (current, wrong) => {
      const { question } = current as RiverHop
      if (question) {
        const from = cycle.findIndex(({ word }) => word === question.text)
        const step = question.label.includes('after') ? 1 : -1
        expect(question.target.id).toBe(ids[from + step])
        checked.add(question.label + question.text)
      }
      return hopper(current, wrong)
    })
    expect(checked.size).toBe(10)
  })

  it.each(wordSets)('can be flown with $wordsName', ({ id, words }) => {
    const [sky] = games
    for (const level of levels) {
      const game = playThrough(sky!.create(level, riverTopics[0]!, id), flyer)
      expect(game.finished).toBe(true)
      expect(game.mistakes).toBe(0)
    }
    expect(words.length).toBeGreaterThan(3)
  })

  it('takes leaves, not stars, when Panda hits a storm', () => {
    const game = new SkyPanda(2)
    game.leafCount = 5
    game.storms = [{ hit: false, x: 162, y: game.y }]
    game.step(1 / 60, idleInput)
    expect(game.leafCount).toBeLessThan(5)
    expect(game.mistakes).toBe(0)
  })

  it('has home-language text for every game', () => {
    for (const { goal, how, name, twists } of games)
      for (const text of [goal, how, name, ...Object.values(twists)])
        expect(Object.keys(riverUiTranslations)).toContain(text)
  })

  it('keeps the best stars', () => {
    window.localStorage.clear()
    saveStars('river-hop', 1, 3)
    saveStars('river-hop', 1, 1)
    saveStars('river-hop', 2, 2)
    expect(loadStars()).toEqual({ 'river-hop': 3, 'river-hop:2': 2 })
  })
})

describe('game screen', () => {
  let frames: FrameRequestCallback[] = []
  let now = 0
  const runFrames = (count: number) =>
    act(() => {
      for (let frame = 0; frame < count; frame += 1) {
        now += 50
        frames.splice(0).forEach((callback) => callback(now))
      }
    })

  function renderAt(entry: string) {
    return render(
      <RouterProvider
        router={createMemoryRouter(
          [
            { path: '/games', element: <Arcade /> },
            { path: '/games/:gameId', element: <GameScreen /> },
          ],
          { initialEntries: [entry] },
        )}
      />,
    )
  }

  beforeEach(() => {
    window.localStorage.clear()
    frames = []
    now = 0
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) =>
      frames.push(callback),
    )
    vi.stubGlobal('cancelAnimationFrame', () => {
      frames = []
    })
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      fakeCanvas().ctx as never,
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('plays with the keyboard, pauses and saves stars', async () => {
    const user = userEvent.setup()
    renderAt('/games/tumbling-notes')
    expect(
      screen.getByText('Sort each falling note before it lands.'),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Start' }))

    const find = () =>
      notes.find(({ text }) =>
        document
          .querySelector('main')
          ?.textContent?.includes(`Where does this note go?${text}`),
      )
    await user.click(screen.getByRole('button', { name: 'Pause' }))
    const before = find()
    runFrames(300)
    expect(find()).toBe(before)
    await user.click(
      screen.getAllByRole('button', { name: 'Keep going' })[0] as HTMLElement,
    )

    for (
      let turn = 0;
      turn < 40 && !screen.queryByText('You did it!');
      turn++
    ) {
      const goal = lines.findIndex(({ id }) => id === find()?.bucketId)
      if (goal === 0) fireEvent.keyDown(window, { key: 'ArrowLeft' })
      if (goal === 2) fireEvent.keyDown(window, { key: 'ArrowRight' })
      fireEvent.keyUp(window, { key: goal ? 'ArrowRight' : 'ArrowLeft' })
      runFrames(1)
      fireEvent.keyDown(window, { key: 'ArrowDown' })
      fireEvent.keyUp(window, { key: 'ArrowDown' })
      runFrames(25)
    }
    expect(screen.getByText('You got everything right!')).toBeInTheDocument()
    expect(loadStars()).toEqual({ 'tumbling-notes': 3 })

    expect(screen.getByText('New costume!')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Wear it' }))
    expect(window.localStorage.getItem('ib-quest:costume:v1')).toContain(
      '"wearing":"detective"',
    )
    await user.click(screen.getByRole('link', { name: 'Play another game' }))
    expect(
      screen.getByRole('link', { name: /tumbling notes.*3 of 9 stars/i }),
    ).toBeInTheDocument()
  })

  it('follows a finger and stops when it lifts', async () => {
    const user = userEvent.setup()
    renderAt('/games/sky-panda')
    await user.click(screen.getByRole('button', { name: /slower/i }))
    await user.click(screen.getByRole('button', { name: 'Start' }))
    const stage = screen.getByRole('img', { name: /hold to fly up/i })
    fireEvent.pointerDown(stage)
    runFrames(5)
    fireEvent.pointerMove(stage)
    fireEvent.pointerUp(stage)
    fireEvent.keyDown(window, { key: ' ' })
    runFrames(5)
    fireEvent.keyUp(window, { key: ' ' })
    runFrames(60 * 6)
    expect(screen.getByText(/try again|yes!/i)).toBeInTheDocument()
  })

  it('shows a helpful page for an unknown game', () => {
    renderAt('/games/nope')
    expect(screen.getByText('Trail not found')).toBeInTheDocument()
  })
})
