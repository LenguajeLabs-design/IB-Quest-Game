import type { PhotoId } from '../../content/data/photos'
import type { Look } from '../characters/useLook'
import type { EffectName } from '../../lib/music'

/** Games are drawn on a stage that is always this tall. Its width changes. */
export const STAGE_HEIGHT = 500

export type GameInput = {
  held: boolean
  /** True for one step when a finger, mouse button or space goes down or up. */
  pressed: boolean
  released: boolean
  /** Where the finger is, or null when only the keyboard is used. */
  x: number | null
  y: number | null
  /** -1, 0 or 1 from the arrow keys. `tapX` is for one step only. */
  keyY: number
  tapX: number
  tapDown: boolean
}

export const idleInput: GameInput = {
  held: false,
  pressed: false,
  released: false,
  x: null,
  y: null,
  keyY: 0,
  tapX: 0,
  tapDown: false,
}

export type Prompt = { label: string; text: string }
export type GameFeedback = { good: boolean; text: string; word?: string }
export type Practice = { detail: string; photo: PhotoId; title: string }

export const levels = [1, 2, 3] as const
export type Level = (typeof levels)[number]

export type Paint = {
  /** True when the player prefers less movement. */
  calm: boolean
  ctx: CanvasRenderingContext2D
  font: string
  home: (text: string) => string | undefined
  look: Look
  photo: (id: PhotoId) => HTMLImageElement | undefined
}

export type Spark = {
  color: string
  life: number
  vx: number
  vy: number
  x: number
  y: number
}

export abstract class Game {
  width = 900
  readonly height = STAGE_HEIGHT
  time = 0
  finished = false
  mistakes = 0
  feedback: GameFeedback | null = null
  abstract prompt: Prompt
  /** How far through the game the player is, from 0 to 1. */
  abstract readonly done: number
  sparks: Spark[] = []
  private effects: EffectName[] = []
  private practice = new Map<string, Practice>()

  constructor(readonly level: Level = 1) {}

  step(seconds: number, input: GameInput) {
    if (this.finished) return
    this.time += seconds
    for (const spark of this.sparks) {
      spark.life -= seconds
      spark.x += spark.vx * seconds
      spark.y += spark.vy * seconds
      spark.vy += 500 * seconds
    }
    this.sparks = this.sparks.filter(({ life }) => life > 0)
    this.update(seconds, input)
  }

  protected abstract update(seconds: number, input: GameInput): void
  abstract draw(paint: Paint): void

  get stars() {
    return this.mistakes === 0 ? 3 : this.mistakes <= 3 ? 2 : 1
  }

  get toPractise() {
    return [...this.practice.values()]
  }

  takeEffects() {
    return this.effects.splice(0)
  }

  protected play(effect: EffectName) {
    this.effects.push(effect)
  }

  protected right(feedback: Omit<GameFeedback, 'good'>) {
    this.feedback = { good: true, ...feedback }
    this.play('correct')
  }

  protected wrong(feedback: Omit<GameFeedback, 'good'>, practise: Practice) {
    this.mistakes += 1
    this.feedback = { good: false, ...feedback }
    this.practice.set(practise.title, practise)
    this.play('tryAgain')
  }

  protected burst(x: number, y: number, color: string, count = 18) {
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2
      const speed = 120 + Math.random() * 180
      this.sparks.push({
        color,
        life: 0.5 + Math.random() * 0.4,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 80,
        x,
        y,
      })
    }
  }
}

export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value))
export const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount
/** Starts quickly and slows down at the end. */
export const ease = (amount: number) => 1 - (1 - clamp(amount, 0, 1)) ** 3
