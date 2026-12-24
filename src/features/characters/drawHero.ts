import { costumeArt } from '../costumes/costumeArt'
import { ellipse } from '../games/art'
import { characterArt } from './characterArt'
import type { Look } from './useLook'

/** The player's character, looking right. `x` and `y` are the middle of the body. */
export function drawHero(
  ctx: CanvasRenderingContext2D,
  pose: {
    angle?: number
    blink?: boolean
    legs?: number
    look: Look
    mood?: 'happy' | 'oops'
    /** An open mouth that smiles, not one that breathes in. */
    laugh?: boolean
    /** 0 is closed and 1 is wide open. */
    mouth?: number
    size?: number
    /** More than 1 is short and wide. Less than 1 is tall and thin. */
    squash?: number
    tail?: number
    x: number
    y: number
  },
) {
  const {
    angle = 0,
    blink = false,
    laugh = false,
    legs = 0,
    look,
    mood = 'happy',
    mouth = 0,
    size = 1,
    squash = 1,
    tail = 0,
    x,
    y,
  } = pose
  const hero = characterArt[look.character]
  const outfit = costumeArt[look.costume]
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(size * squash, size / squash)

  hero.back(ctx, tail)
  outfit.back?.(ctx, tail)
  hero.body(ctx, legs)
  outfit.body?.(ctx, tail)

  hero.head(ctx)
  outfit.mask?.(ctx, tail)

  if (mood === 'oops') {
    ctx.strokeStyle = '#21100a'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    for (const eye of [-7, 14]) {
      ctx.beginPath()
      ctx.moveTo(eye - 4, -25)
      ctx.lineTo(eye + 4, -18)
      ctx.moveTo(eye + 4, -25)
      ctx.lineTo(eye - 4, -18)
      ctx.stroke()
    }
  } else if (blink) {
    ctx.strokeStyle = '#21100a'
    ctx.lineWidth = 2.6
    ctx.lineCap = 'round'
    for (const eye of [-7, 14]) {
      ctx.beginPath()
      ctx.arc(eye, -23, 5, 0.4, Math.PI - 0.4)
      ctx.stroke()
    }
  } else {
    for (const eye of [-7, 14]) {
      ellipse(ctx, eye, -21, 5.2, 6.8, '#2a1030')
      ellipse(ctx, eye, -17.6, 3.2, 2.5, '#8a4a78')
      ellipse(ctx, eye + 1.2, -23.6, 2.3, 2.6, 'white')
      ellipse(ctx, eye - 1.9, -18.4, 1, 1.1, 'white')
    }
  }
  if (laugh) {
    ctx.fillStyle = '#6b1f1f'
    ctx.beginPath()
    ctx.moveTo(-4, -10)
    ctx.quadraticCurveTo(5, -7, 14, -10)
    ctx.quadraticCurveTo(13, 3, 5, 3)
    ctx.quadraticCurveTo(-3, 3, -4, -10)
    ctx.fill()
    ellipse(ctx, 5, -0.6, 4.6, 2.6, '#ff8a8a')
  } else if (mouth > 0.05) {
    ellipse(ctx, 7, -7, 4 + mouth * 9, 2 + mouth * 11, '#6b1f1f')
    ellipse(ctx, 7, -3 + mouth * 3, 2 + mouth * 5, 1 + mouth * 4, '#ff8a8a')
  } else {
    ctx.strokeStyle = '#4a2417'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(4, -10, 5, 0.3, Math.PI - 0.3)
    ctx.stroke()
  }
  hero.nose(ctx, mouth * 4)
  outfit.top?.(ctx, tail)
  ctx.restore()
}
