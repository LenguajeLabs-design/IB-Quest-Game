import { drawPanda, drawPhoto, drawSparks, roundBox, sky, textBox } from './art'
import { riverContent } from '../../content/river'
import { clamp, Game, type GameInput, type Level, type Paint } from './Game'
import { getNotes, shuffle, type Line, type Note } from './notes'

/** Notes to swallow, seconds to cross the stage and seconds between notes. */
const settings = {
  1: { needed: 3, cross: 9.5, gap: 2.7 },
  2: { needed: 4, cross: 7.6, gap: 2.2 },
  3: { needed: 4, cross: 7.2, gap: 2.1 },
}
const LANES = 3

type FloatingNote = {
  note: Note
  /** 0 is full size. 1 is small enough to swallow. */
  pulled: number
  spat: boolean
  turn: number
  x: number
  y: number
}

/** Hold to breathe in. Swallow only the notes that fit the line of inquiry. */
export class NoteGulp extends Game {
  y = 250
  floating: FloatingNote[] = []
  prompt = { label: 'Gulp notes about', text: '' }
  breathing = false
  private readonly lines: Line[]
  private readonly notes: Note[]
  private readonly order: Line[]
  private round = 0
  private eaten: string[] = []
  private nextNote = 0.6
  private lastLane = -1
  private sinceGood = 0
  private full = 0
  private oops = 0

  constructor(
    level?: Level,
    private readonly river = riverContent,
  ) {
    super(level)
    const { lines, notes } = getNotes(river)
    this.lines = lines
    this.notes = notes
    this.order = shuffle(lines)
    this.startRound()
  }

  get line() {
    return this.order[this.round]
  }

  /** Level 3 asks for every note except one kind. */
  fits({ bucketId }: Note) {
    return (bucketId === this.line?.id) === this.level < 3
  }

  private get needed() {
    return settings[this.level].needed
  }

  get done() {
    return (
      (this.round * this.needed + this.eaten.length) /
      (this.order.length * this.needed)
    )
  }

  get pandaX() {
    return clamp(this.width * 0.13, 50, 120)
  }

  get cardWidth() {
    return Math.min(310, this.width * 0.63)
  }

  private startRound() {
    this.eaten = []
    this.floating = []
    this.nextNote = 0.6
    this.sinceGood = 1
    this.prompt = {
      label: this.level < 3 ? 'Gulp notes about' : 'Gulp every note except',
      text: this.line?.label ?? '',
    }
  }

  private addNote() {
    const shown = new Set(this.floating.map(({ note }) => note.id))
    const free = this.notes.filter(
      ({ id }) => !shown.has(id) && !this.eaten.includes(id),
    )
    const good = free.filter((note) => this.fits(note))
    const other = free.filter((note) => !this.fits(note))
    // At least every third note is one that fits.
    const wantGood = this.sinceGood >= 2 || Math.random() < 0.5
    const [first, second] = wantGood ? [good, other] : [other, good]
    const note = shuffle(first)[0] ?? shuffle(second)[0]
    if (!note) return
    this.sinceGood = this.fits(note) ? 0 : this.sinceGood + 1
    const lane =
      shuffle([0, 1, 2].filter((option) => option !== this.lastLane))[0] ?? 0
    this.lastLane = lane
    this.floating.push({
      note,
      pulled: 0,
      spat: false,
      turn: 0,
      x: this.width + this.cardWidth / 2 + 10,
      y: ((lane + 0.5) * this.height) / LANES,
    })
  }

  protected update(seconds: number, input: GameInput) {
    this.oops = Math.max(0, this.oops - seconds)
    this.full = Math.max(0, this.full - seconds)
    this.breathing = input.held && this.oops === 0
    if (input.keyY) this.y += input.keyY * 380 * seconds
    else if (input.held && input.y !== null)
      this.y += clamp(input.y - this.y, -520 * seconds, 520 * seconds)
    this.y = clamp(this.y, 55, this.height - 55)

    this.nextNote -= seconds
    if (this.nextNote <= 0) {
      this.addNote()
      this.nextNote = settings[this.level].gap
    }

    const mouthX = this.pandaX + 30
    const reach = Math.min(270, this.width * 0.5)
    const nearest = this.breathing
      ? this.floating
          .filter(
            ({ spat, x, y }) =>
              !spat &&
              Math.abs(y - this.y) < 80 &&
              x - this.cardWidth / 2 < mouthX + reach &&
              x > mouthX,
          )
          .sort((a, b) => a.x - b.x)[0]
      : undefined

    const drift = (this.width + this.cardWidth) / settings[this.level].cross
    for (const item of this.floating) {
      if (item.spat) {
        item.x += 620 * seconds
        item.y -= 90 * seconds
        item.turn += 7 * seconds
      } else if (item === nearest) {
        item.pulled = Math.min(1, item.pulled + seconds * 1.5)
        const pull = 130 + item.pulled * 520
        item.x = Math.max(mouthX, item.x - pull * seconds)
        item.y += (this.y - 8 - item.y) * Math.min(1, seconds * 6)
      } else {
        item.pulled = Math.max(0, item.pulled - seconds * 2)
        item.x -= drift * seconds
      }
    }

    const swallowed = this.floating.find(
      (item) => item === nearest && item.pulled > 0.85 && item.x < mouthX + 45,
    )
    if (swallowed) this.swallow(swallowed)
    this.floating = this.floating.filter(
      ({ spat, x }) =>
        x > -this.cardWidth / 2 && (!spat || x < this.width + this.cardWidth),
    )
  }

  private swallow(item: FloatingNote) {
    const { note } = item
    if (!this.fits(note)) {
      item.spat = true
      this.oops = 0.8
      const line = this.lines.find(({ id }) => id === note.bucketId)
      this.wrong(
        { text: note.hint },
        { title: note.text, detail: line?.label ?? '' },
      )
      return
    }
    this.floating = this.floating.filter((other) => other !== item)
    this.eaten.push(note.id)
    this.full = 0.7
    this.burst(this.pandaX + 30, this.y, '#ffd43d')
    this.play('gulp')
    this.right({ text: note.text })
    if (this.eaten.length < this.needed) return
    this.round += 1
    this.eaten = []
    if (this.line) {
      this.play('clear')
      this.startRound()
    } else this.finished = true
  }

  draw(paint: Paint) {
    const { calm, ctx } = paint
    const { height, width } = this
    if (this.river.topic.id === 'ocean')
      sky(ctx, width, height, '#1c86b8', '#0b3f73')
    else sky(ctx, width, height, '#7a86c9', '#2e3f7d')
    ctx.globalAlpha = 0.42
    drawPhoto(ctx, paint.photo(this.river.topic.photo), 0, 0, width, height)
    ctx.globalAlpha = 1
    ctx.strokeStyle = 'rgb(255 255 255 / 45%)'
    ctx.lineWidth = 2
    for (let index = 0; index < 14; index += 1) {
      const rise = calm ? 0 : this.time * (22 + (index % 4) * 9)
      const y = height - ((index * 71 + rise) % (height + 30))
      ctx.beginPath()
      ctx.arc((index * 131) % width, y, 4 + (index % 4) * 2, 0, Math.PI * 2)
      ctx.stroke()
    }

    const mouthX = this.pandaX + 30
    if (this.breathing) {
      const reach = Math.min(270, width * 0.5)
      ctx.fillStyle = 'rgb(255 255 255 / 16%)'
      ctx.beginPath()
      ctx.moveTo(mouthX, this.y - 14)
      ctx.lineTo(mouthX + reach, this.y - 82)
      ctx.lineTo(mouthX + reach, this.y + 82)
      ctx.lineTo(mouthX, this.y + 4)
      ctx.fill()
      ctx.strokeStyle = 'rgb(255 255 255 / 70%)'
      ctx.lineWidth = 3
      for (let index = 0; index < 4; index += 1) {
        const along = 1 - (((calm ? 0 : this.time * 1.6) + index / 4) % 1)
        const x = mouthX + along * reach
        ctx.beginPath()
        ctx.ellipse(x, this.y - 5, 6, 12 + along * 60, 0, -1.2, 1.2)
        ctx.stroke()
      }
    }

    for (const item of this.floating) {
      const { note, pulled, turn, x, y } = item
      const bob = calm ? 0 : Math.sin(this.time * 2 + y) * 5
      const size = item.spat ? 0.5 : 1 - pulled * 0.72
      const cardHeight = 138
      ctx.save()
      ctx.translate(x, y + (pulled ? 0 : bob))
      ctx.rotate(calm ? 0 : turn + pulled * Math.sin(this.time * 30) * 0.06)
      ctx.scale(size, size)
      const left = -this.cardWidth / 2
      const photoWidth = this.cardWidth * 0.36
      roundBox(ctx, left, -69, this.cardWidth, cardHeight, 16, '#fff3b8')
      drawPhoto(
        ctx,
        paint.photo(note.photo),
        left + 6,
        -63,
        photoWidth,
        cardHeight - 12,
        12,
      )
      textBox(paint, note.text, {
        x: left + photoWidth + 14,
        y: -63,
        width: this.cardWidth - photoWidth - 24,
        height: cardHeight - 12,
        size: 23,
      })
      ctx.restore()
    }

    const round = 1 + this.eaten.length * 0.06 + (this.full > 0 ? 0.14 : 0)
    drawPanda(ctx, {
      x: this.pandaX,
      y: this.y,
      legs: 0.7,
      size: round,
      squash: this.full > 0 ? 1.12 : 1,
      tail: this.time * 4,
      costume: paint.costume,
      mood: this.oops > 0 ? 'oops' : 'happy',
      mouth: this.breathing ? 1 : this.oops > 0 ? 0.7 : 0,
    })
    ctx.fillStyle = 'rgb(210 245 255 / 14%)'
    ctx.strokeStyle = 'rgb(255 255 255 / 75%)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(this.pandaX + 1, this.y - 20 * round, 39 * round, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()

    roundBox(ctx, 12, 12, 30 + this.needed * 26, 36, 18, 'rgb(7 28 75 / 72%)')
    for (let index = 0; index < this.needed; index += 1) {
      ctx.fillStyle =
        index < this.eaten.length ? '#ffd43d' : 'rgb(255 255 255 / 35%)'
      ctx.beginPath()
      ctx.arc(40 + index * 26, 30, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    drawSparks(paint, this.sparks)
  }
}
