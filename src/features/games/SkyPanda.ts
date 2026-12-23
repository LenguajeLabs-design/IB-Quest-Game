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
import {
  clamp,
  ease,
  Game,
  mix,
  type GameInput,
  type Level,
  type Paint,
} from './Game'
import { getSkyWords, type SkyWords } from '../words/wordSets'
import { shuffle, type ChallengeWord } from './notes'

const CRUISE_SECONDS = 3
const READ_SECONDS = { 1: 5, 2: 4.4, 3: 4 }
const LANES = 3

/** Hold to fly up, then steer into the cloud that says what the teacher means. */
export class SkyPanda extends Game {
  y = 240
  leaves: { x: number; y: number }[] = []
  leafCount = 0
  storms: { hit: boolean; x: number; y: number }[] = []
  phase: 'cruise' | 'choose' = 'cruise'
  gates: ChallengeWord[] = []
  gateX = 0
  prompt = { label: 'Your teacher says', text: '' }
  private speed = 0
  private clock = 0
  private distance = 0
  private boost = 0
  private oops = 0
  private queue: ChallengeWord[]
  private solved = 0

  constructor(
    level?: Level,
    private readonly set: SkyWords = getSkyWords(),
  ) {
    super(level)
    this.queue = shuffle(set.words)
    this.cruise()
  }

  get done() {
    return this.solved / this.set.words.length
  }

  get word() {
    return this.queue[0]
  }

  get lane() {
    return clamp(Math.floor((this.y / this.height) * LANES), 0, LANES - 1)
  }

  private get pandaX() {
    return clamp(this.width * 0.18, 52, 150)
  }

  private get gateWidth() {
    return Math.min(330, this.width * 0.62)
  }

  private cruise() {
    const { word } = this
    if (!word) return
    this.phase = 'cruise'
    this.clock = 0
    // Level 3 turns the question around: from the meaning to the word.
    this.prompt =
      this.level === 3
        ? { label: 'What do we call this?', text: word.meaning }
        : {
            label: this.set.label,
            text: shuffle(word.teacherSays)[0] ?? word.word,
          }
    if (this.level > 1) {
      const high = Math.random() < 0.5
      this.storms.push(
        { hit: false, x: this.width + 160, y: high ? 110 : 390 },
        { hit: false, x: this.width + 470, y: high ? 390 : 110 },
      )
    }
    const start = Math.random() * 6
    for (let index = 0; index < 9; index += 1)
      this.leaves.push({
        x: this.width + 40 + index * 52,
        y: 240 + Math.sin(start + index * 0.55) * 150,
      })
  }

  protected update(seconds: number, input: GameInput) {
    this.clock += seconds
    this.boost = Math.max(0, this.boost - seconds)
    this.oops = Math.max(0, this.oops - seconds)
    const rush = 1 + this.boost * 1.6
    this.distance += 170 * rush * seconds

    const lift = input.held || input.keyY < 0
    this.speed = clamp(
      this.speed + (lift ? -1050 : 620) * seconds,
      -290,
      input.keyY > 0 ? 330 : 210,
    )
    this.y += this.speed * seconds
    if (this.y < 48 || this.y > this.height - 48) {
      this.y = clamp(this.y, 48, this.height - 48)
      this.speed = 0
    }

    for (const item of this.leaves) item.x -= 270 * rush * seconds
    this.leaves = this.leaves.filter((item) => {
      if (Math.hypot(item.x - this.pandaX, item.y - this.y) < 46) {
        this.leafCount += 1
        this.play('collect')
        return false
      }
      return item.x > -40
    })

    for (const storm of this.storms) {
      storm.x -= 270 * rush * seconds
      if (
        !storm.hit &&
        Math.hypot(storm.x - this.pandaX, storm.y - this.y) < 72
      ) {
        // A storm costs leaves, not stars.
        storm.hit = true
        this.oops = 0.8
        this.leafCount = Math.max(0, this.leafCount - 3)
        this.burst(this.pandaX, this.y, '#a9e34b', 10)
        this.play('splash')
      }
    }
    this.storms = this.storms.filter(({ x }) => x > -90)

    if (this.phase === 'cruise') {
      if (this.clock > CRUISE_SECONDS) this.showGates()
      return
    }
    const parked = this.width - this.gateWidth / 2 - 14
    if (this.clock < READ_SECONDS[this.level])
      this.gateX = mix(
        this.width + this.gateWidth,
        parked,
        ease(this.clock / 0.9),
      )
    else this.gateX -= 480 * seconds
    if (this.gateX - this.gateWidth / 2 <= this.pandaX + 20) this.choose()
  }

  private showGates() {
    const { word } = this
    if (!word) return
    this.phase = 'choose'
    this.clock = 0
    this.gateX = this.width * 2
    const others = this.set.words.filter(({ id }) => id !== word.id)
    this.gates = shuffle([word, ...shuffle(others).slice(0, LANES - 1)])
  }

  private choose() {
    const { word } = this
    const picked = this.gates[this.lane]
    if (!word || !picked) return
    this.queue.shift()
    if (picked.id === word.id) {
      this.solved += 1
      this.boost = 1
      this.burst(this.pandaX + 40, this.y, '#ffd43d', 26)
      this.right({ word: word.word, text: word.meaning })
    } else {
      // The word comes back at the end.
      this.queue.push(word)
      this.oops = 1
      this.wrong(
        { word: picked.word, text: picked.meaning },
        { title: word.word, detail: word.meaning },
      )
    }
    this.gates = []
    if (this.queue.length === 0) this.finished = true
    else this.cruise()
  }

  draw(paint: Paint) {
    const { calm, ctx } = paint
    const { height, width } = this
    const travel = calm ? 0 : this.distance
    sky(ctx, width, height, '#3aa0e8', '#d9f4ff')
    for (let index = 0; index < 5; index += 1) {
      const span = width + 240
      const x = ((index * 257 - travel * 0.25) % span) + span
      cloud(ctx, (x % span) - 120, 60 + ((index * 83) % 210), 1.1)
    }
    hills(ctx, width, 480, 130, travel * 0.3, '#8fd0a9')
    hills(ctx, width, 500, 90, travel * 0.6 + 300, '#4fae7c')

    this.leaves.forEach(({ x, y }) =>
      leaf(ctx, x, y, 17, Math.sin(this.time * 4 + x / 60) * 0.5),
    )

    for (const { hit, x, y } of this.storms) {
      ctx.globalAlpha = hit ? 0.4 : 1
      cloud(ctx, x, y, 1.25, '#59637d')
      ctx.fillStyle = '#ffd43d'
      ctx.beginPath()
      ctx.moveTo(x + 6, y + 14)
      ctx.lineTo(x - 14, y + 46)
      ctx.lineTo(x + 1, y + 44)
      ctx.lineTo(x - 6, y + 72)
      ctx.lineTo(x + 20, y + 36)
      ctx.lineTo(x + 6, y + 37)
      ctx.fill()
      ctx.globalAlpha = 1
    }

    const laneHeight = height / LANES
    const left = this.gateX - this.gateWidth / 2
    this.gates.forEach((gate, lane) => {
      const y = lane * laneHeight + 9
      const near = lane === this.lane
      roundBox(
        ctx,
        left,
        y,
        this.gateWidth,
        laneHeight - 18,
        38,
        near ? '#fff6c9' : 'rgb(255 255 255 / 94%)',
        near ? '#f2a900' : '#8cc7e8',
        near ? 7 : 4,
      )
      textBox(paint, this.level === 3 ? gate.word : gate.action, {
        x: left + 18,
        y: y + 8,
        width: this.gateWidth - 36,
        height: laneHeight - 34,
        size: 25,
      })
    })

    if (this.boost > 0 && !calm) {
      ctx.strokeStyle = 'rgb(255 255 255 / 75%)'
      ctx.lineWidth = 4
      for (let index = 0; index < 5; index += 1) {
        const y = this.y - 50 + index * 25
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(this.pandaX - 60 - ((index * 31) % 40), y)
        ctx.stroke()
      }
    }

    const tilt = calm ? 0 : clamp(this.speed / 700, -0.4, 0.35)
    const spin = calm ? 0 : this.oops * Math.PI * 2
    ctx.save()
    ctx.translate(this.pandaX, this.y)
    ctx.rotate(tilt + spin)
    // A striped kite holds Panda up.
    const flap = Math.sin(this.time * 9) * 3
    ctx.strokeStyle = '#4a2417'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(-36, -58 + flap)
    ctx.lineTo(0, 8)
    ctx.lineTo(38, -58 + flap)
    ctx.stroke()
    ;['#ff6b4a', '#ffd43d', '#25b7a8', '#6f7bf7'].forEach((color, index) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(-56 + index * 28, -56 + flap * (index % 3 ? 0.3 : 1))
      ctx.quadraticCurveTo(-42 + index * 28, -96, 0, -92)
      ctx.quadraticCurveTo(
        -14 + index * 28,
        -90,
        -28 + index * 28,
        -56 + flap * (index % 2 ? 1 : 0.3),
      )
      ctx.fill()
    })
    drawPanda(ctx, {
      costume: paint.costume,
      x: 0,
      y: 0,
      legs: 1,
      tail: this.time * 5,
      mood: this.oops > 0 ? 'oops' : 'happy',
      mouth: this.boost > 0 ? 0.6 : 0,
    })
    ctx.restore()

    roundBox(ctx, 12, 12, 92, 36, 18, 'rgb(7 28 75 / 72%)')
    leaf(ctx, 36, 30, 12, -0.4)
    ctx.fillStyle = 'white'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.font = `800 20px ${paint.font}`
    ctx.fillText(String(this.leafCount), 56, 31)
    drawSparks(paint, this.sparks)
  }
}
