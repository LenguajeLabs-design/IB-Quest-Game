import { drawPanda, drawPhoto, drawSparks, roundBox, sky, textBox } from './art'
import { clamp, Game, type GameInput, type Paint } from './Game'
import { lines, notes, shuffle, type Note } from './notes'

const NEEDED = 3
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
  private order = shuffle(lines)
  private round = 0
  private eaten: string[] = []
  private nextNote = 0.6
  private lastLane = -1
  private sinceGood = 0
  private full = 0
  private oops = 0

  constructor() {
    super()
    this.startRound()
  }

  get line() {
    return this.order[this.round]
  }

  get done() {
    return (
      (this.round * NEEDED + this.eaten.length) / (this.order.length * NEEDED)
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
      label: 'Gulp notes about',
      text: this.line?.label ?? '',
    }
  }

  private addNote() {
    const shown = new Set(this.floating.map(({ note }) => note.id))
    const free = notes.filter(
      ({ id }) => !shown.has(id) && !this.eaten.includes(id),
    )
    const good = free.filter(({ bucketId }) => bucketId === this.line?.id)
    const other = free.filter(({ bucketId }) => bucketId !== this.line?.id)
    // At least every third note is one that fits.
    const wantGood = this.sinceGood >= 2 || Math.random() < 0.5
    const note = shuffle(wantGood && good.length ? good : other)[0]
    if (!note) return
    this.sinceGood = note.bucketId === this.line?.id ? 0 : this.sinceGood + 1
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
      this.nextNote = 2.7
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

    const drift = (this.width + this.cardWidth) / 9.5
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
    if (note.bucketId !== this.line?.id) {
      item.spat = true
      this.oops = 0.8
      const line = lines.find(({ id }) => id === note.bucketId)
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
    if (this.eaten.length < NEEDED) return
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
    sky(ctx, width, height, '#1c86b8', '#0b3f73')
    ctx.globalAlpha = 0.42
    drawPhoto(ctx, paint.photo('reef-fish'), 0, 0, width, height)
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

    roundBox(ctx, 12, 12, 30 + NEEDED * 26, 36, 18, 'rgb(7 28 75 / 72%)')
    for (let index = 0; index < NEEDED; index += 1) {
      ctx.fillStyle =
        index < this.eaten.length ? '#ffd43d' : 'rgb(255 255 255 / 35%)'
      ctx.beginPath()
      ctx.arc(40 + index * 26, 30, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    drawSparks(paint, this.sparks)
  }
}
