import { ellipse } from '../games/art'
import type { CharacterId } from './characters'

type CharacterArt = {
  /** Behind everything, such as a tail or a shell. */
  back: (ctx: CanvasRenderingContext2D, sway: number) => void
  body: (ctx: CanvasRenderingContext2D, legs: number) => void
  head: (ctx: CanvasRenderingContext2D) => void
  nose: (ctx: CanvasRenderingContext2D, lift: number) => void
}

/** One paper piece of a character, with a thin shadow on the piece behind it. */
const part: typeof ellipse = (ctx, x, y, width, height, color, turn = 0) => {
  ellipse(ctx, x + 0.9, y + 2.2, width, height, 'rgb(38 10 24 / 24%)', turn)
  ellipse(ctx, x, y, width, height, color, turn)
}

/** Soft light on something round. */
function shine(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  const light = ctx.createRadialGradient(x, y, 1, x, y, size)
  light.addColorStop(0, 'rgb(255 236 190 / 60%)')
  light.addColorStop(1, 'rgb(255 236 190 / 0%)')
  ctx.fillStyle = light
  ctx.beginPath()
  ctx.arc(x, y, size, 0, Math.PI * 2)
  ctx.fill()
}

const rust = '#e8703a'
const dark = '#5a2c22'
const cream = '#fff6e6'

const green = '#6fc36b'
const deepGreen = '#4aa257'
const paleGreen = '#b4e6a0'
const shell = '#a8612c'
const plate = '#dd9a4b'

/**
 * Every body and head has the same size and place, so that each costume fits
 * each character.
 */
export const characterArt: Record<CharacterId, CharacterArt> = {
  panda: {
    back: (ctx, tail) => {
      // A thick tail with rings, from the back of the body.
      const rings = 9
      for (let ring = rings; ring >= 0; ring -= 1) {
        const along = ring / rings
        part(
          ctx,
          -16 - along * 36,
          14 - Math.sin(along * 2.2 + tail) * 17 * along - along * 6,
          9.5 - along * 1.5,
          9.5 - along * 1.5,
          ring === rings ? dark : ring % 3 === 1 ? '#f3a56b' : rust,
        )
      }
    },
    body: (ctx, legs) => {
      part(ctx, -9, 29 - legs * 4, 7, 9, dark, -legs * 0.8)
      part(ctx, 10, 29 + legs * 2, 7, 9, dark, -legs * 0.8)
      part(ctx, 0, 14, 21, 20, rust)
      part(ctx, 6, 17, 12, 13, dark)
      part(ctx, 18, 12 - legs * 6, 6, 10, dark, -0.9 - legs * 0.4)
    },
    head: (ctx) => {
      // Ears and head
      part(ctx, -17, -37, 10, 11, dark, -0.4)
      part(ctx, 19, -37, 10, 11, dark, 0.4)
      part(ctx, -17, -36, 6.5, 7.5, cream, -0.4)
      part(ctx, 19, -36, 6.5, 7.5, cream, 0.4)
      part(ctx, 1, -20, 29, 24.5, rust)
      shine(ctx, -5, -30, 24)
      part(ctx, -17, -13, 9, 10, cream, 0.4)
      part(ctx, 21, -13, 8, 10, cream, -0.4)
      part(ctx, -8, -30, 5, 3.5, cream, -0.4)
      part(ctx, 14, -30, 5, 3.5, cream, 0.4)
      part(ctx, 4, -10, 13, 9.5, cream)
      ellipse(ctx, -15.5, -10, 5, 3.2, 'rgb(255 120 140 / 60%)')
      ellipse(ctx, 22, -10, 4.6, 3.2, 'rgb(255 120 140 / 60%)')
    },
    nose: (ctx, lift) => ellipse(ctx, 5, -14 - lift, 4.2, 3, '#21100a'),
  },

  turtle: {
    back: (ctx, sway) => {
      part(ctx, -36, 28, 9, 4.5, green, -0.5 + Math.sin(sway) * 0.2)
      part(ctx, -10, 11, 32, 28, '#ffe3a3', -0.25)
      part(ctx, -11, 9, 30, 26, shell, -0.25)
      for (const [x, y, size] of [
        [-32, 12, 6],
        [-30, -1, 5.5],
        [-27, 24, 5.5],
        [-19, 8, 8],
        [-17, -9, 6],
        [-14, 27, 6],
      ] as const)
        ellipse(ctx, x, y, size, size * 1.08, plate, -0.25)
    },
    body: (ctx, legs) => {
      part(ctx, -10, 30 - legs * 4, 7.5, 9, deepGreen, 0.3 - legs * 0.8)
      part(ctx, 10, 30 + legs * 2, 7.5, 9, deepGreen, -legs * 0.8)
      part(ctx, 0, 14, 21, 20, green)
      part(ctx, 5, 16, 14, 15, '#ffe9ac')
      for (const [y, width] of [
        [10, 11],
        [17, 12.5],
        [24, 10],
      ] as const)
        ellipse(ctx, 5, y, width, 0.8, '#e3bd6c')
      // A flipper
      part(ctx, 21, 11 - legs * 6, 6.5, 13, deepGreen, -0.9 - legs * 0.4)
    },
    head: (ctx) => {
      part(ctx, 1, -20, 29, 24.5, green)
      shine(ctx, -5, -30, 24)
      for (const [x, y, size] of [
        [-15, -34, 4],
        [-7, -39, 3],
        [-21, -26, 2.8],
        [16, -36, 3.6],
        [23, -28, 2.6],
      ] as const)
        ellipse(ctx, x, y, size, size * 0.8, deepGreen)
      part(ctx, 4, -9, 16, 10, paleGreen)
      ellipse(ctx, -15.5, -10, 5, 3.2, 'rgb(255 120 140 / 65%)')
      ellipse(ctx, 23, -10, 4.4, 3.2, 'rgb(255 120 140 / 65%)')
    },
    nose: (ctx, lift) => {
      for (const x of [2.4, 7.6]) ellipse(ctx, x, -14 - lift, 1, 1.3, '#2f6b3b')
    },
  },
}
