import { useEffect, useRef } from 'react'
import type { CostumeId } from '../costumes/costumes'
import { drawKite, drawPanda, leaf } from './art'
import {
  bubble,
  cut,
  shinyStar,
  getSprite,
  paperCard,
  softShape,
  stamp,
} from './paper'
import {
  drawCloud,
  drawKoi,
  drawStone,
  drawWater,
  drawWorld,
  type World,
} from './scenery'

const HEIGHT = 500
const FRAME_MS = 32
export type Act = 'fly' | 'gulp' | 'hop' | 'sort' | 'win'

type Show = {
  act: Act
  costume: CostumeId
  ground: string
  stars: number | undefined
  time: number
  width: number
  world: World
}

/** The last sheet of paper. It has the colour of whatever is below the picture. */
function drawGround(
  ctx: CanvasRenderingContext2D,
  width: number,
  color: string,
) {
  const w = Math.ceil(width)
  const sprite = getSprite(`ground|${w}|${color}`, w, 110, (paint) => {
    const points: [number, number][] = [
      [-90, 200],
      [-60, 52],
    ]
    for (let x = 0; x <= w + 90; x += 88)
      points.push([x, 46 + Math.sin(x / 71) * 13 + Math.sin(x / 31) * 6])
    points.push([w + 90, 200])
    cut(paint, softShape(points), color, 12)
  })
  stamp(ctx, sprite, w / 2, HEIGHT - 54)
}

function drawWin(ctx: CanvasRenderingContext2D, show: Show) {
  const { costume, ground, stars, time, width } = show
  const middle = width / 2
  if (stars !== undefined)
    [0, 1, 2].forEach((index) => {
      // Stars drop in on strings, one after another, and then swing.
      const drop = Math.min(1, Math.max(0, time * 1.5 - index * 0.35))
      const settle = 1 - (1 - drop) ** 3
      const side = index - 1
      const x = middle + side * Math.min(190, width * 0.3)
      const y = -90 + settle * (index === 1 ? 184 : 226)
      const swing = Math.sin(time * 1.3 + index * 1.7) * 0.07
      ctx.save()
      ctx.translate(x, -60)
      ctx.rotate(swing)
      ctx.strokeStyle = 'rgb(255 246 220 / 80%)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(0, -20)
      ctx.lineTo(0, y + 6)
      ctx.stroke()
      shinyStar(ctx, 0, y + 60, index === 1 ? 70 : 58, index < stars)
      ctx.restore()
    })
  const hill = getSprite(`hill|${ground}`, 520, 190, (paint) =>
    cut(
      paint,
      softShape([
        [-20, 260],
        [50, 150],
        [170, 52],
        [262, 34],
        [360, 58],
        [470, 140],
        [540, 260],
      ]),
      ground,
      12,
    ),
  )
  stamp(ctx, hill, middle, stars === undefined ? 432 : 454)
  const hop = Math.abs(Math.sin(time * 3.1)) * 13
  drawPanda(ctx, {
    costume,
    size: 1.7,
    squash: 1 + (hop < 3 ? 0.05 : -0.02),
    tail: time * 3,
    laugh: true,
    x: middle,
    y: (stars === undefined ? 312 : 334) - hop,
  })
}

const acts: Record<Act, (ctx: CanvasRenderingContext2D, show: Show) => void> = {
  win: drawWin,
  fly: (ctx, { costume, time, width }) => {
    drawCloud(ctx, width * 0.2, 356, 0.9)
    ;[0, 1, 2, 3].forEach((index) =>
      leaf(
        ctx,
        width * (0.18 + index * 0.2),
        96 - Math.sin(index * 1.1) * 40,
        15,
        Math.sin(time * 2 + index) * 0.5,
      ),
    )
    ctx.save()
    ctx.translate(width * 0.52, 250 + Math.sin(time * 1.5) * 12)
    ctx.rotate(-0.13 + Math.sin(time * 1.1) * 0.05)
    ctx.scale(1.75, 1.75)
    drawKite(ctx, time)
    drawPanda(ctx, { costume, legs: 1, tail: time * 4, x: 0, y: 0 })
    ctx.restore()
  },
  hop: (ctx, { costume, time, width }) => {
    drawWater(ctx, width, 372, 0, time)
    drawKoi(ctx, width * 0.5, 432, Math.sin(time * 4), false)
    drawStone(ctx, width * 0.2, 316, 96, 190, false)
    drawStone(ctx, width * 0.84, 290, 128, 210, false)
    drawPanda(ctx, {
      angle: 0.12,
      costume,
      legs: 1,
      size: 1.75,
      tail: time * 3,
      x: width * 0.47,
      y: 212 + Math.sin(time * 1.8) * 9,
    })
    leaf(ctx, width * 0.84, 254, 25, Math.sin(time * 2) * 0.2)
  },
  gulp: (ctx, { costume, time, width }) => {
    ctx.save()
    ctx.translate(width * 0.78, 178 + Math.sin(time * 1.4) * 8)
    ctx.rotate(0.12)
    paperCard(ctx, -56, -42, 112, 84, '#fff3cf', { tape: '#ff9d7a' })
    ctx.strokeStyle = '#c9a77e'
    ctx.lineWidth = 6
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (const [y, to] of [
      [-14, 34],
      [6, 30],
      [26, 8],
    ] as const) {
      ctx.moveTo(-36, y)
      ctx.lineTo(to, y)
    }
    ctx.stroke()
    ctx.restore()
    const y = 268 + Math.sin(time * 1.2) * 9
    drawPanda(ctx, {
      costume,
      legs: 0.7,
      mouth: 1,
      size: 1.85,
      tail: time * 3,
      x: width * 0.36,
      y,
    })
    bubble(ctx, width * 0.36 + 2, y - 37, 76)
    for (let index = 0; index < 7; index += 1)
      bubble(
        ctx,
        width * (0.52 + ((index * 0.17) % 0.4)),
        400 - ((time * 26 + index * 61) % 420),
        5 + (index % 3) * 4,
      )
  },
  sort: (ctx, { costume, time, width }) => {
    ;['#ffe06b', '#92ebd2', '#ffb3cf'].forEach((color, index) => {
      const x = width * (0.2 + index * 0.3)
      paperCard(
        ctx,
        x - width * 0.13,
        366 - (index === 1 ? 0 : 42),
        width * 0.26,
        38,
        '#fff3cf',
        { seed: index + 2 },
      )
      paperCard(ctx, x - width * 0.14, 406, width * 0.28, 60, color, {
        seed: index + 5,
      })
    })
    ctx.save()
    ctx.translate(width * 0.5, 262 + Math.sin(time * 1.6) * 10)
    ctx.rotate(-0.06)
    drawPanda(ctx, { costume, size: 1.6, tail: time * 3, x: 4, y: -72 })
    paperCard(ctx, -66, -24, 132, 72, '#fff3cf', { tape: '#ff9d7a' })
    ctx.restore()
  },
}

/** A small paper theatre: scenery, Panda, and the edge of the page below. */
export function Diorama({
  act,
  className,
  costume,
  ground,
  label,
  stars,
  still = false,
  world,
}: {
  act: Act
  className?: string | undefined
  costume: CostumeId
  ground: string
  label?: string | undefined
  stars?: number | undefined
  /** Drawn once, for pages with many pictures. */
  still?: boolean
  world: World
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    function draw(time: number) {
      if (!canvas || !ctx) return
      const { clientHeight, clientWidth } = canvas
      if (!clientHeight || !clientWidth) return
      const sharp = Math.min(2, window.devicePixelRatio || 1)
      const height = Math.round(clientHeight * sharp)
      const wide = Math.round(clientWidth * sharp)
      if (canvas.width !== wide || canvas.height !== height) {
        canvas.width = wide
        canvas.height = height
      }
      const scale = height / HEIGHT
      const width = wide / scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      const travel = time * 26
      drawWorld(ctx, world, width, { travel })
      acts[act](ctx, { act, costume, ground, stars, time, width, world })
      drawWorld(ctx, world, width, { front: true })
      drawGround(ctx, width, ground)
    }

    if (still || calm) {
      const drawStill = () => draw(3)
      drawStill()
      window.addEventListener('resize', drawStill)
      return () => window.removeEventListener('resize', drawStill)
    }
    let first = 0
    let last = 0
    let frame = requestAnimationFrame(function next(now) {
      first ||= now
      if (now - last > FRAME_MS) {
        last = now
        draw((now - first) / 1000)
      }
      frame = requestAnimationFrame(next)
    })
    return () => cancelAnimationFrame(frame)
  }, [act, costume, ground, stars, still, world])

  return (
    <canvas
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={className}
      ref={ref}
      role={label ? 'img' : undefined}
    />
  )
}
