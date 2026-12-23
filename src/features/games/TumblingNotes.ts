import { drawPanda, drawPhoto, drawSparks, roundBox, sky, textBox } from './art'
import { riverContent } from '../../content/river'
import {
  clamp,
  ease,
  Game,
  type GameInput,
  type Level,
  type Paint,
} from './Game'
import { getNotes, shuffle, type Line, type Note } from './notes'

const LABEL_HEIGHT = 74
const BLOCK_HEIGHT = 58
const NOTE_HEIGHT = 104
const MOST_BLOCKS = 5
const SWAP_SECONDS = 0.7
const FALL_SPEED = { 1: 34, 2: 48, 3: 42 }

/** A settled note, or a stone left by a note in the wrong place. */
type Block = { note: Note | null }

/** Move each falling note to its line of inquiry. A full row disappears. */
export class TumblingNotes extends Game {
  lines: Line[]
  columns: Block[][]
  column = 1
  y = 0
  prompt = { label: 'Where does this note go?', text: '' }
  private drawnX = 0
  private dropping = false
  private queue: Note[]
  private readonly total: number
  private swap = 0
  private placed = 0
  private flash = 0
  private wait = 0

  constructor(level?: Level, river = riverContent) {
    super(level)
    const { lines, notes } = getNotes(river)
    this.lines = lines
    this.queue = shuffle(notes)
    this.total = notes.length
    // Level 2 begins with stones in two of the three columns.
    const stones = shuffle([0, 2, 2])
    this.columns = lines.map((_, index) =>
      Array.from({ length: level === 2 ? (stones[index] ?? 0) : 0 }, () => ({
        note: null,
      })),
    )
    this.nextNote()
  }

  get note() {
    return this.queue[0]
  }

  get done() {
    return this.placed / this.total
  }

  private get floor() {
    return this.height - LABEL_HEIGHT
  }

  private get columnWidth() {
    return this.width / this.lines.length
  }

  private nextNote() {
    this.y = -NOTE_HEIGHT / 2
    this.column = 1
    this.drawnX = 0
    this.dropping = false
    this.prompt = {
      label: 'Where does this note go?',
      text: this.note?.text ?? '',
    }
  }

  protected update(seconds: number, input: GameInput) {
    this.flash = Math.max(0, this.flash - seconds)
    this.swap = Math.max(0, this.swap - seconds)
    this.wait = Math.max(0, this.wait - seconds)
    if (this.wait > 0) return

    if (input.tapX)
      this.column = clamp(this.column + input.tapX, 0, this.lines.length - 1)
    if (input.tapDown) this.dropping = true
    if (input.pressed) {
      const tapped =
        input.x === null
          ? this.column
          : clamp(
              Math.floor(input.x / this.columnWidth),
              0,
              this.lines.length - 1,
            )
      if (tapped === this.column) this.dropping = true
      else this.column = tapped
    }
    this.drawnX +=
      ((this.column - 1) * this.columnWidth - this.drawnX) *
      Math.min(1, seconds * 16)

    this.y +=
      (this.dropping ? 900 : FALL_SPEED[this.level] + this.placed * 2.6) *
      seconds
    const stack = this.columns[this.column]
    if (!stack) return
    const landing = this.floor - stack.length * BLOCK_HEIGHT - NOTE_HEIGHT
    if (this.y >= landing) this.land(stack)
  }

  private land(stack: Block[]) {
    const { note } = this
    if (!note) return
    this.queue.shift()
    this.wait = 0.35
    const x = (this.column + 0.5) * this.columnWidth
    const y = this.floor - stack.length * BLOCK_HEIGHT - 30
    if (this.lines[this.column]?.id === note.bucketId) {
      stack.push({ note })
      this.placed += 1
      this.burst(x, y, '#ffd43d', 12)
      this.right({ text: note.text })
    } else {
      stack.push({ note: null })
      // The note comes back, but not straight away.
      this.queue.splice(3, 0, note)
      const line = this.lines.find(({ id }) => id === note.bucketId)
      this.wrong(
        { text: note.hint },
        { title: note.text, detail: line?.label ?? '' },
      )
    }

    if (this.columns.every(({ length }) => length > 0)) {
      this.columns.forEach((column) => column.shift())
      this.flash = 0.6
      this.wait = 0.6
      this.play('clear')
      if (this.level === 3 && this.queue.length > 0) this.swapColumns()
      this.lines.forEach((_, index) =>
        this.burst(
          (index + 0.5) * this.columnWidth,
          this.floor - 30,
          '#7be0ff',
          12,
        ),
      )
    }
    if (this.columns.some(({ length }) => length >= MOST_BLOCKS)) {
      // Panda clears away the stones, so nobody has to lose.
      this.columns = this.columns.map((column) =>
        column.filter((block) => block.note),
      )
      this.play('splash')
    }
    if (this.queue.length === 0) this.finished = true
    else this.nextNote()
  }

  /** Every column moves one place to the left. The first one goes to the end. */
  private swapColumns() {
    const turn = <T>(items: T[]) => [...items.slice(1), ...items.slice(0, 1)]
    this.lines = turn(this.lines)
    this.columns = turn(this.columns)
    this.swap = SWAP_SECONDS
    this.wait = SWAP_SECONDS
  }

  private columnX(index: number) {
    const from = (index + 1) % this.lines.length
    const left = ease(1 - this.swap / SWAP_SECONDS)
    return (from + (index - from) * left) * this.columnWidth
  }

  draw(paint: Paint) {
    const { ctx } = paint
    const { columnWidth, floor, height, width } = this
    sky(ctx, width, height, '#12386e', '#1b6f95')
    this.lines.forEach((line, index) => {
      const x = this.columnX(index)
      roundBox(
        ctx,
        x + 5,
        6,
        columnWidth - 10,
        height - 12,
        18,
        index === this.column
          ? 'rgb(255 255 255 / 24%)'
          : 'rgb(255 255 255 / 9%)',
      )
      roundBox(
        ctx,
        x + 5,
        floor,
        columnWidth - 10,
        LABEL_HEIGHT - 6,
        14,
        { causes: '#ffd43d', effects: '#8fe3d6' }[line.id] ?? '#ffb59e',
      )
      textBox(paint, line.label, {
        x: x + 11,
        y: floor + 3,
        width: columnWidth - 22,
        height: LABEL_HEIGHT - 14,
        size: 21,
      })
    })

    this.columns.forEach((column, index) =>
      column.forEach((block, row) => {
        const x = this.columnX(index) + 10
        const y = floor - (row + 1) * BLOCK_HEIGHT + 3
        if (block.note) {
          roundBox(ctx, x, y, columnWidth - 20, 52, 10, '#fffdf4')
          drawPhoto(
            ctx,
            paint.photo(block.note.photo),
            x + 4,
            y + 4,
            columnWidth - 28,
            44,
            8,
          )
        } else {
          roundBox(ctx, x, y, columnWidth - 20, 52, 14, '#7d8b96', '#5d6a74')
          ctx.fillStyle = '#95a3ad'
          for (const [across, down, size] of [
            [0.18, 16, 7],
            [0.42, 34, 9],
            [0.6, 14, 6],
            [0.8, 32, 8],
          ] as const) {
            ctx.beginPath()
            ctx.ellipse(
              x + (columnWidth - 20) * across,
              y + down,
              size * 1.5,
              size * 0.8,
              0,
              0,
              Math.PI * 2,
            )
            ctx.fill()
          }
        }
      }),
    )

    if (this.flash > 0) {
      ctx.globalAlpha = this.flash
      ctx.fillStyle = 'white'
      ctx.fillRect(0, floor - BLOCK_HEIGHT, width, BLOCK_HEIGHT)
      ctx.globalAlpha = 1
    }

    const { note } = this
    if (note) {
      const noteWidth = columnWidth - 16
      const x = width / 2 + this.drawnX - noteWidth / 2
      ctx.save()
      ctx.shadowColor = 'rgb(0 0 0 / 35%)'
      ctx.shadowBlur = 16
      roundBox(ctx, x, this.y, noteWidth, NOTE_HEIGHT, 14, '#fff3b8')
      ctx.restore()
      // A narrow note shows its photo. Its words are above the game.
      const wide = noteWidth > 200
      const photoWidth = wide ? noteWidth * 0.38 : noteWidth - 10
      drawPhoto(
        ctx,
        paint.photo(note.photo),
        x + 5,
        this.y + 5,
        photoWidth,
        NOTE_HEIGHT - 10,
        10,
      )
      if (wide)
        textBox(paint, note.text, {
          x: x + photoWidth + 12,
          y: this.y + 5,
          width: noteWidth - photoWidth - 20,
          height: NOTE_HEIGHT - 10,
          size: 20,
        })
      // Panda rides down on the note.
      drawPanda(ctx, {
        costume: paint.costume,
        x: x + noteWidth - 32,
        y: this.y - 27,
        size: 0.72,
        legs: this.dropping ? 1 : 0,
        tail: this.time * 3,
        mouth: this.dropping ? 0.7 : 0,
      })
    }
    drawSparks(paint, this.sparks)
  }
}
