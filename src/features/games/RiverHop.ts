import { drawHero } from '../characters/drawHero'
import { drawSparks, leaf, textBox } from './art'
import { drawKoi, drawStone, drawWater, drawWorld } from './scenery'
import { ease, Game, mix, type GameInput, type Level, type Paint } from './Game'
import { cycle, shuffle, type ChallengeWord } from './notes'

const TOP = 262
const HOP_SECONDS = 0.62

type Stone = { hidden: boolean; step: ChallengeWord }

type Question = {
  label: string
  /** A step that would be confusing to see on a stone. */
  notShown?: string
  show: 'action' | 'meaning' | 'word'
  target: ChallengeWord
  text: string
}

function makeQuestions(level: Level): Question[] {
  if (level === 3) {
    return shuffle(
      cycle.slice(1).flatMap((after, index): Question[] => {
        const before = cycle[index]
        if (!before) return []
        return [
          {
            label: 'What comes after this?',
            text: before.word,
            notShown: before.id,
            show: 'word',
            target: after,
          },
          {
            label: 'What comes before this?',
            text: after.word,
            notShown: after.id,
            show: 'word',
            target: before,
          },
        ]
      }),
    )
  }
  const inOrder = cycle.map((target, index): Question => ({
    label: 'The inquiry cycle',
    text: index === 0 ? 'Which step comes first?' : 'What comes next?',
    show: level === 1 ? 'word' : 'meaning',
    target,
  }))
  const meanings = cycle.map((target): Question => ({
    label: 'Find what this means',
    text: target.word,
    show: level === 1 ? 'meaning' : 'action',
    target,
  }))
  return [...inOrder, ...meanings]
}

/** Hold to move the leaf, let go to hop to the stone with the answer. */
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
  private shownAs: Question['show'] = 'word'
  private travelled = 0
  private sized = false
  private sway = 0
  private readonly questions: Question[]

  constructor(level?: Level) {
    super(level)
    this.questions = makeQuestions(this.level)
    this.nextStep()
  }

  get done() {
    return this.hops / this.questions.length
  }

  get question() {
    return this.questions[this.hops]
  }

  get target() {
    return this.question?.target
  }

  /** How far the stones move to each side after level 1. */
  private get drift() {
    return this.level === 1 ? 0 : this.width < 620 ? 11 : 34
  }

  private get startX() {
    return this.width < 620 ? 36 : 92
  }

  private get field() {
    const left = this.startX + (this.width < 620 ? 32 : 76) + this.drift
    return { left, right: this.width - 4 - this.drift }
  }

  stoneBox(index: number) {
    const { left, right } = this.field
    const space = (right - left) / this.stones.length
    const width = Math.min(230, space - (this.width < 620 ? 9 : 12))
    return { middle: left + space * (index + 0.5) + this.sway, width }
  }

  get aimX() {
    const { left, right } = this.field
    return mix(left - this.drift - 16, right + this.drift - 6, this.aim)
  }

  private nextStep() {
    const { question } = this
    if (!question) return
    const { label, notShown, show, target, text } = question
    const others = cycle.filter(({ id }) => id !== target.id && id !== notShown)
    const count = this.width < 620 ? 1 : 2
    this.stones = shuffle([target, ...shuffle(others).slice(0, count)]).map(
      (step) => ({ step, hidden: false }),
    )
    this.phase = 'aim'
    this.aim = 0
    this.direction = 1
    this.aiming = false
    this.shownAs = show
    this.prompt = { label, text }
  }

  protected update(seconds: number, input: GameInput) {
    this.clock += seconds
    if (!this.sized) {
      // The stage width is only known once the game is on the screen.
      this.sized = true
      this.nextStep()
    }
    if (this.phase === 'aim' || this.phase === 'hop')
      this.sway = Math.sin(this.time * 1.2) * this.drift
    if (this.phase === 'aim') {
      if (input.pressed) {
        this.aiming = true
        this.aim = 0
        this.direction = 1
      }
      if (this.aiming && input.held) {
        this.aim +=
          this.direction *
          (seconds /
            ((this.width < 620 ? 1.7 : 2.1) - this.level * 0.15 + 0.15))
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
      if (this.hops >= this.questions.length) this.finished = true
      else this.phase = 'scroll'
      return
    }
    this.phase = 'splash'
    this.burst(this.hopTo, TOP + 90, '#ffffff', 22)
    if (stone && this.target) {
      stone.hidden = true
      this.wrong(
        { word: stone.step.word, text: stone.step.meaning },
        {
          photo: this.target.photo,
          title: this.target.word,
          detail: this.target.meaning,
        },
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
    drawWorld(ctx, 'river', width, { travel })
    const water = 352
    drawWater(ctx, width, water, travel, calm ? 0 : this.time)
    for (let index = 0; index < 3; index += 1) {
      const swim = calm ? 0 : this.time * (26 + index * 9)
      const span = width + 160
      const x = (((index * 370 + swim - travel) % span) + span) % span
      drawKoi(
        ctx,
        x - 80,
        412 + index * 30,
        calm ? 0 : Math.sin(this.time * 5 + index * 2),
        index === 1,
      )
    }

    // The stone Panda is standing on
    const startX = this.startX - slide
    drawStone(ctx, startX, TOP, width < 620 ? 54 : 78, height - TOP, false)

    const show = this.shownAs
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
      drawStone(ctx, x, TOP, stoneWidth, height - TOP, true)
      textBox(paint, step[show], {
        x: x - stoneWidth / 2 + 14,
        y: TOP + 32,
        width: stoneWidth - 36,
        height: height - TOP - 46,
        size: show === 'word' ? 28 : 23,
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
      ctx.strokeStyle = '#fffbe8'
      ctx.lineWidth = 6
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
    drawHero(ctx, {
      x,
      y,
      legs,
      squash,
      tail: this.time * 3,
      look: paint.look,
      mood: this.phase === 'splash' ? 'oops' : 'happy',
    })
    ctx.restore()
    drawWorld(ctx, 'river', width, { front: true })
    drawSparks(paint, this.sparks)
  }
}
