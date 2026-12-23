import {
  cloud,
  drawPanda,
  drawSparks,
  hills,
  leaf,
  roundBox,
  sky,
  textBox,
} from './art'
import { ease, Game, mix, type GameInput, type Paint } from './Game'
import { cycle, shuffle, type ChallengeWord } from './notes'

const TOP = 262
const HOP_SECONDS = 0.62

type Stone = { hidden: boolean; step: ChallengeWord }

/**
 * Hold to move the leaf, let go to hop. The first trip puts the steps in order.
 * The second trip matches each step to its meaning.
 */
export class RiverHop extends Game {
  stones: Stone[] = []
  phase: 'aim' | 'hop' | 'splash' | 'scroll' = 'aim'
  /** Where the leaf is, from 0 (near) to 1 (far). */
  aim = 0
  prompt = { label: '', text: '' }
  private aiming = false
  private direction = 1
  private clock = 0
  private hopTo = 0
  private landed = -1
  private hops = 0
  private travelled = 0
  private sized = false

  constructor() {
    super()
    this.nextStep()
  }

  get done() {
    return this.hops / (cycle.length * 2)
  }

  get target() {
    return cycle[this.hops % cycle.length]
  }

  get secondTrip() {
    return this.hops >= cycle.length
  }

  private get startX() {
    return this.width < 620 ? 36 : 92
  }

  private get field() {
    const left = this.startX + (this.width < 620 ? 32 : 76)
    return { left, right: this.width - 4 }
  }

  stoneBox(index: number) {
    const { left, right } = this.field
    const space = (right - left) / this.stones.length
    const width = Math.min(230, space - (this.width < 620 ? 9 : 12))
    return { middle: left + space * (index + 0.5), width }
  }

  get aimX() {
    const { left, right } = this.field
    return mix(left - 16, right - 6, this.aim)
  }

  private nextStep() {
    const { target } = this
    if (!target) return
    const others = cycle.filter(({ id }) => id !== target.id)
    const count = this.width < 620 ? 1 : 2
    this.stones = shuffle([target, ...shuffle(others).slice(0, count)]).map(
      (step) => ({ step, hidden: false }),
    )
    this.phase = 'aim'
    this.aim = 0
    this.direction = 1
    this.aiming = false
    this.prompt = this.secondTrip
      ? { label: 'Find what this means', text: target.word }
      : {
          label: 'The inquiry cycle',
          text:
            this.hops === 0 ? 'Which step comes first?' : 'What comes next?',
        }
  }

  protected update(seconds: number, input: GameInput) {
    this.clock += seconds
    if (!this.sized) {
      // The stage width is only known once the game is on the screen.
      this.sized = true
      this.nextStep()
    }
    if (this.phase === 'aim') {
      if (input.pressed) {
        this.aiming = true
        this.aim = 0
        this.direction = 1
      }
      if (this.aiming && input.held) {
        this.aim += this.direction * (seconds / (this.width < 620 ? 1.7 : 2.1))
        if (this.aim > 1 || this.aim < 0) {
          this.direction = this.aim > 1 ? -1 : 1
          this.aim = this.aim > 1 ? 1 : 0
        }
      }
      if (this.aiming && input.released) {
        this.phase = 'hop'
        this.clock = 0
        this.hopTo = this.aimX
        this.play('jump')
      }
      return
    }
    if (this.phase === 'hop' && this.clock >= HOP_SECONDS) this.land()
    else if (this.phase === 'splash' && this.clock > 0.9) {
      this.phase = 'aim'
      this.aiming = false
      this.aim = 0
    } else if (this.phase === 'scroll' && this.clock > 0.55) {
      this.travelled += this.stoneBox(this.landed).middle - this.startX
      this.nextStep()
    }
  }

  private land() {
    this.clock = 0
    this.landed = this.stones.findIndex(({ hidden }, index) => {
      const { middle, width } = this.stoneBox(index)
      return !hidden && Math.abs(this.hopTo - middle) <= width / 2 + 6
    })
    const stone = this.stones[this.landed]
    if (stone && stone.step.id === this.target?.id) {
      this.burst(this.hopTo, TOP - 20, '#ffd43d')
      this.right({ word: stone.step.word, text: stone.step.meaning })
      this.hops += 1
      if (this.done >= 1) this.finished = true
      else this.phase = 'scroll'
      return
    }
    this.phase = 'splash'
    this.burst(this.hopTo, TOP + 90, '#ffffff', 22)
    if (stone && this.target) {
      stone.hidden = true
      this.wrong(
        { word: stone.step.word, text: stone.step.meaning },
        { title: this.target.word, detail: this.target.meaning },
      )
    } else {
      // Missing every stone is a slip, not a wrong answer.
      this.feedback = {
        good: false,
        text: 'Splash! Let go when the leaf is on a stone.',
      }
    }
    this.play('splash')
  }

  draw(paint: Paint) {
    const { calm, ctx } = paint
    const { height, width } = this
    const scrolling = this.phase === 'scroll'
    const slide = scrolling
      ? ease(this.clock / 0.5) *
        (this.stoneBox(this.landed).middle - this.startX)
      : 0
    const travel = calm ? 0 : this.travelled + slide
    sky(ctx, width, height, '#7fd0f5', '#f3fbe4')
    cloud(ctx, width * 0.25, 58, 1)
    cloud(ctx, width * 0.75, 92, 1.3)
    hills(ctx, width, 300, 130, travel * 0.15, '#9ed8b0')
    hills(ctx, width, 330, 90, travel * 0.3 + 200, '#5cb685')

    const water = 352
    ctx.fillStyle = '#2b93c9'
    ctx.fillRect(0, water, width, height - water)

    ctx.strokeStyle = 'rgb(255 255 255 / 45%)'
    ctx.lineWidth = 4
    for (let index = 0; index < 9; index += 1) {
      const x =
        ((((index * 143 - travel + this.time * (calm ? 0 : 14)) %
          (width + 90)) +
          width +
          90) %
          (width + 90)) -
        60
      const y = water + 18 + ((index * 47) % 120)
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + 18, y - 8, x + 36, y)
      ctx.stroke()
    }

    // The stone Panda is standing on
    const startX = this.startX - slide
    this.drawRock(ctx, startX, width < 620 ? 54 : 74, height - TOP, '#8b9aa5')

    this.stones.forEach(({ hidden, step }, index) => {
      const { middle, width: stoneWidth } = this.stoneBox(index)
      const sinking =
        this.phase === 'splash' && hidden && index === this.landed
          ? ease(this.clock / 0.7) * 260
          : 0
      if (hidden && !sinking) return
      const fade = scrolling && index !== this.landed ? 1 - this.clock * 2 : 1
      if (fade <= 0) return
      ctx.globalAlpha = fade
      const x = middle - slide
      ctx.save()
      ctx.translate(0, sinking)
      this.drawRock(ctx, x, stoneWidth, height - TOP, '#76858f')
      roundBox(
        ctx,
        x - stoneWidth / 2 + 7,
        TOP + 24,
        stoneWidth - 14,
        height - TOP - 34,
        12,
        '#fffdf4',
      )
      textBox(paint, this.secondTrip ? step.meaning : step.word, {
        x: x - stoneWidth / 2 + 10,
        y: TOP + 28,
        width: stoneWidth - 20,
        height: height - TOP - 42,
        size: this.secondTrip ? 23 : 28,
      })
      ctx.restore()
      ctx.globalAlpha = 1
    })

    let x = this.startX
    let y = TOP - 38
    let squash = 1 + Math.sin(this.time * 4) * 0.02
    let legs = 0
    if (this.phase === 'aim' && this.aiming) {
      squash = 1.14
      const { aimX } = this
      ctx.setLineDash([3, 11])
      ctx.lineCap = 'round'
      ctx.strokeStyle = '#102c50'
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(x + 20, y - 24)
      ctx.quadraticCurveTo((x + aimX) / 2, 40, aimX, TOP - 34)
      ctx.stroke()
      ctx.setLineDash([])
      leaf(ctx, aimX, TOP - 18, 22, 0)
    } else if (this.phase === 'hop') {
      const along = this.clock / HOP_SECONDS
      x = mix(x, this.hopTo, along)
      y -= Math.sin(along * Math.PI) * 150
      squash = 0.9
      legs = 1
    } else if (this.phase === 'splash') {
      x = this.hopTo
      y += ease(this.clock / 0.6) * 260
    } else if (scrolling) {
      const { middle } = this.stoneBox(this.landed)
      x = mix(this.hopTo, middle, ease(this.clock / 0.5)) - slide
      squash = 1 + 0.25 * Math.max(0, 1 - this.clock * 5)
    }
    ctx.save()
    if (this.phase === 'splash') {
      ctx.beginPath()
      ctx.rect(0, 0, width, water + 30)
      ctx.clip()
    }
    drawPanda(ctx, {
      x,
      y,
      legs,
      squash,
      tail: this.time * 3,
      mood: this.phase === 'splash' ? 'oops' : 'happy',
    })
    ctx.restore()
    drawSparks(paint, this.sparks)
  }

  private drawRock(
    ctx: CanvasRenderingContext2D,
    x: number,
    width: number,
    height: number,
    color: string,
  ) {
    roundBox(ctx, x - width / 2, TOP, width, height + 30, 20, color)
    roundBox(ctx, x - width / 2 - 3, TOP - 5, width + 6, 24, 12, '#63b34d')
  }
}
