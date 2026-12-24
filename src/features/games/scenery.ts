import {
  blob,
  cut,
  cutShape,
  dice,
  getSprite,
  plumpStar,
  puff,
  softShape,
  stamp,
  type Point,
} from './paper'

type Ctx = CanvasRenderingContext2D
export type World = 'lanterns' | 'reef' | 'river' | 'rooftops' | 'sky'

const HEIGHT = 500
/** Strips of scenery repeat after this distance. */
const TILE = 1200

/** One sheet of the paper theatre. Near sheets move faster than far ones. */
type Sheet = {
  /** Nothing is drawn below this height. */
  bottom?: number
  /** Draws in front of the game, such as leaves around the edge. */
  front?: boolean
  paint: (ctx: Ctx) => void
  speed: number
  /** Nothing is drawn above this height. */
  top: number
}
type Scenery = {
  back: (ctx: Ctx, width: number) => void
  sheets: Sheet[]
}

/** Repeats a thing at both ends, so a strip has no seam. */
const around = (x: number, draw: (x: number) => void) => {
  for (const shift of [-TILE, 0, TILE]) draw(x + shift)
}

type Ridge = {
  base: number
  color: string
  /** Straight cuts for rock and roofs. Soft ones for hills and sand. */
  sharp?: boolean
  seed: number
  tall: number
}
const ridgeY = ({ base, seed, tall }: Ridge, x: number) => {
  const turn = (x / TILE) * Math.PI * 2
  return (
    base -
    tall *
      (0.5 +
        0.28 * Math.sin(turn * (2 + (seed % 2)) + seed) +
        0.22 * Math.sin(turn * (5 + (seed % 3)) + seed * 2.3))
  )
}

function ridge(ctx: Ctx, details: Ridge, lift = 9) {
  const { color, seed, sharp = false, tall } = details
  const random = dice(seed)
  const points: Point[] = []
  for (let x = 0; x < TILE - 20; x += 26 + random() * 40)
    points.push([x, ridgeY(details, x) + (random() - 0.5) * tall * 0.12])
  const all: Point[] = [-1, 0, 1].flatMap((turn) =>
    points.map(([x, y]): Point => [x + turn * TILE, y]),
  )
  const closed: Point[] = [[-TILE, 900], ...all, [TILE * 2, 900]]
  const path = sharp ? cutShape(closed) : softShape(closed)
  cut(ctx, path, color, lift)
  const light = ctx.createLinearGradient(0, details.base - tall, 0, 520)
  light.addColorStop(0, 'rgb(255 255 255 / 38%)')
  light.addColorStop(0.55, 'rgb(255 255 255 / 0%)')
  light.addColorStop(1, 'rgb(90 30 140 / 22%)')
  ctx.fillStyle = light
  ctx.fill(path)
}

/** A round moon or sun, with rings of light around it. */
function glow(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: string,
  light: string,
) {
  for (const grow of [4.6, 3.3, 2.3, 1.55]) {
    ctx.globalAlpha = 0.2
    ctx.fillStyle = light
    ctx.beginPath()
    ctx.arc(x, y, size * grow, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x, y, size, 0, Math.PI * 2)
  ctx.fill()
}

/** A sky that melts from one candy colour into the next. */
function skyOf(ctx: Ctx, width: number, colors: string[]) {
  const light = ctx.createLinearGradient(0, 0, 0, HEIGHT)
  colors.forEach((color, index) =>
    light.addColorStop(index / (colors.length - 1), color),
  )
  ctx.fillStyle = light
  ctx.fillRect(0, 0, width, HEIGHT)
}

function sparkles(
  ctx: Ctx,
  width: number,
  count: number,
  low: number,
  color: string,
) {
  const random = dice(8)
  ctx.fillStyle = color
  for (let index = 0; index < count; index += 1) {
    const x = random() * width
    const y = random() * low
    const size = 2 + random() * 5
    const path = new Path2D()
    path.moveTo(x, y - size * 1.8)
    path.quadraticCurveTo(x, y, x + size * 1.8, y)
    path.quadraticCurveTo(x, y, x, y + size * 1.8)
    path.quadraticCurveTo(x, y, x - size * 1.8, y)
    path.quadraticCurveTo(x, y, x, y - size * 1.8)
    ctx.fill(path)
  }
}

function paperCloud(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: string,
  under: string,
) {
  const bumps = (dy: number, grow: number) => {
    const path = new Path2D()
    for (const [dx, up, r] of [
      [-62, 6, 24],
      [-30, -12, 34],
      [12, -22, 40],
      [50, -2, 30],
      [80, 10, 18],
    ] as const) {
      path.moveTo(x + (dx + r * grow) * size, y + (up + dy) * size)
      path.arc(
        x + dx * size,
        y + (up + dy) * size,
        r * grow * size,
        0,
        Math.PI * 2,
      )
    }
    path.roundRect(
      x - 84 * size,
      y + (4 + dy) * size,
      180 * size,
      26 * size,
      13 * size,
    )
    return path
  }
  cut(ctx, bumps(0, 1), under, 7 * size)
  const light = ctx.createLinearGradient(0, y - 62 * size, 0, y + 30 * size)
  light.addColorStop(0, '#ffffff')
  light.addColorStop(0.55, color)
  light.addColorStop(1, under)
  ctx.fillStyle = light
  ctx.fill(bumps(-6, 0.92))
}

const berries = ['#ff8fc4', '#ffe45c', '#b48bff', '#ffffff']

/** Hundreds of little leaves: dark ones below and sunny ones on top. */
function leaves(
  ctx: Ctx,
  x: number,
  y: number,
  width: number,
  height: number,
  [dark, middle, light]: [string, string, string],
  seed: number,
) {
  const random = dice(seed)
  cut(ctx, blob(x, y, width, height, seed, 15), dark, 7)
  const count = Math.round((width * height) / 26)
  const rows = Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2
    const reach = Math.sqrt(random()) * 1.03
    return [Math.cos(angle) * reach, Math.sin(angle) * reach, random()] as const
  }).sort((a, b) => b[1] - a[1])
  const size = 3.4 + Math.min(width, height) * 0.055
  for (const [dx, dy, luck] of rows) {
    // Light comes from the top left.
    const sun = 0.5 - dy * 0.52 - dx * 0.2 + (luck - 0.5) * 0.5
    ctx.fillStyle = sun > 0.82 ? light : sun > 0.4 ? middle : dark
    ctx.save()
    ctx.translate(x + dx * width, y + dy * height)
    ctx.rotate(0.5 + luck * 1.5 + dx * 0.8)
    ctx.beginPath()
    ctx.moveTo(-size, 0)
    ctx.quadraticCurveTo(0, -size, size * 1.1, 0)
    ctx.quadraticCurveTo(0, size, -size, 0)
    ctx.fill()
    ctx.restore()
  }
}

type Leafy = [string, string, string]
const greens: Leafy = ['#2f9a6b', '#5cc977', '#b9ee7d']
const pinks: Leafy = ['#d85fa6', '#ff94c7', '#ffd2e6']
const teals: Leafy = ['#2183a0', '#45b9bb', '#a4ecd2']
const nights: Leafy = ['#4b3a9c', '#7257c7', '#b08bf0']

/** A wide tree with stars growing in it. */
function starTree(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: Leafy,
  seed: number,
) {
  const trunk = softShape([
    [x - 15 * size, y + 14],
    [x - 9 * size, y - 20 * size],
    [x - 11 * size, y - 52 * size],
    [x + 11 * size, y - 52 * size],
    [x + 9 * size, y - 20 * size],
    [x + 15 * size, y + 14],
  ])
  puff(ctx, trunk, '#b27aa8', [x, y - 20 * size, 26 * size], 3)
  leaves(
    ctx,
    x - 25 * size,
    y - 56 * size,
    30 * size,
    21 * size,
    color,
    seed + 1,
  )
  leaves(
    ctx,
    x + 26 * size,
    y - 57 * size,
    30 * size,
    21 * size,
    color,
    seed + 2,
  )
  leaves(ctx, x, y - 76 * size, 38 * size, 31 * size, color, seed)
  ;[
    [-34, -58],
    [-9, -88],
    [15, -68],
    [36, -55],
    [-12, -58],
  ].forEach(([dx, dy], index) => {
    const at: [number, number, number] = [
      x + dx! * size,
      y + dy! * size,
      6.4 * size,
    ]
    puff(
      ctx,
      plumpStar(at[0], at[1], at[2], index),
      berries[(index + seed) % berries.length]!,
      at,
      2,
    )
  })
}

function bush(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: Leafy,
  seed: number,
) {
  leaves(ctx, x, y - 8 * size, 27 * size, 18 * size, color, seed)
}

/** An island in the sky, with a garden on top. */
function island(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: Leafy,
  seed: number,
) {
  const random = dice(seed)
  const wide = 100 * size
  const rock: Point[] = [[x - wide, y + 4]]
  for (let index = 0; index <= 10; index += 1) {
    const at = index / 10
    const deep = Math.sin(at * Math.PI) * 62 * size
    rock.push([
      x - wide * 0.92 + at * wide * 1.84,
      y + 12 + deep * (index % 2 ? 1 : 0.62) + random() * 6,
    ])
  }
  rock.push([x + wide, y + 4])
  puff(ctx, cutShape(rock), '#b793dc', [x, y + 12, wide * 0.8], 9)
  puff(ctx, blob(x, y, wide, 23 * size, seed, 16), '#7bd98a', [x, y, wide], 3)
  // A sandy path and a pond
  ctx.fillStyle = '#fff0b8'
  ctx.fill(
    softShape([
      [x + 8 * size, y - 23 * size],
      [x + 30 * size, y - 20 * size],
      [x + 4 * size, y + 22 * size],
      [x - 34 * size, y + 20 * size],
    ]),
  )
  puff(
    ctx,
    blob(x + 55 * size, y + 3 * size, 22 * size, 8 * size, 4),
    '#74d8f2',
    [x + 55 * size, y, 22 * size],
    0,
  )
  starTree(ctx, x - 38 * size, y - 2 * size, size, color, seed)
  bush(ctx, x + 64 * size, y - 9 * size, size * 0.6, color, seed + 4)
  for (const [dx, dy, tint] of [
    [-6, 6, '#ff8fc4'],
    [30, -4, '#ffffff'],
    [-72, 7, '#ffe45c'],
    [28, 14, '#b48bff'],
  ] as const)
    flower(
      ctx,
      x + dx * size,
      y + dy * size,
      5 * size,
      tint,
      tint === '#ffe45c' ? '#ff9d5c' : '#ffd84f',
    )
}

function pine(ctx: Ctx, x: number, y: number, size: number, color: string) {
  for (const [up, wide] of [
    [4, 24],
    [24, 19],
    [42, 13],
  ] as const)
    puff(
      ctx,
      softShape([
        [x - wide * size, y - up * size + 6],
        [x - wide * size, y - up * size - 4],
        [x - 2, y - (up + 36) * size],
        [x + 2, y - (up + 36) * size],
        [x + wide * size, y - up * size - 4],
        [x + wide * size, y - up * size + 6],
      ]),
      color,
      [x, y - (up + 10) * size, wide * size * 1.2],
      3,
    )
}

function house(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  wall: string,
  roof: string,
  light: string,
) {
  const w = 20 * size
  const h = 25 * size
  const walls = new Path2D()
  walls.roundRect(x - w, y - h, w * 2, h + 40, 7 * size)
  puff(ctx, walls, wall, [x, y - h * 0.4, w * 1.5], 4)
  puff(
    ctx,
    softShape([
      [x - w - 8 * size, y - h + 7 * size],
      [x - w - 4 * size, y - h - 6 * size],
      [x - 5 * size, y - h - 27 * size],
      [x + 5 * size, y - h - 27 * size],
      [x + w + 4 * size, y - h - 6 * size],
      [x + w + 8 * size, y - h + 7 * size],
    ]),
    roof,
    [x, y - h - 8 * size, w * 1.3],
    4,
  )
  ctx.fillStyle = light
  for (const dx of [-13, 4]) {
    ctx.beginPath()
    ctx.roundRect(x + dx * size, y - h * 0.66, 9 * size, 13 * size, [
      5 * size,
      5 * size,
      2,
      2,
    ])
    ctx.fill()
  }
}

function flower(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: string,
  middle: string,
) {
  for (let petal = 0; petal < 6; petal += 1) {
    const angle = (petal / 6) * Math.PI * 2 + x
    cut(
      ctx,
      blob(
        x + Math.cos(angle) * size * 0.75,
        y + Math.sin(angle) * size * 0.75,
        size * 0.52,
        size * 0.52,
        petal + 1,
        7,
      ),
      color,
      1.5,
    )
  }
  cut(ctx, blob(x, y, size * 0.42, size * 0.42, 3, 7), middle, 1.5)
}

/** Coral like a fan of fingers. */
function coral(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: string,
  seed: number,
) {
  const random = dice(seed)
  const path = new Path2D()
  const fingers = 5
  for (let index = 0; index < fingers; index += 1) {
    const lean = (index / (fingers - 1) - 0.5) * 1.9
    const tall = size * (0.72 + random() * 0.42)
    const tipX = x + Math.sin(lean) * tall
    const tipY = y - Math.cos(lean) * tall
    const thick = size * 0.12
    const sideX = Math.cos(lean) * thick
    const sideY = Math.sin(lean) * thick
    path.moveTo(x - sideX, y - sideY + 12)
    path.quadraticCurveTo(
      (x + tipX) / 2 - sideX * 1.7,
      (y + tipY) / 2,
      tipX - sideX,
      tipY - sideY,
    )
    path.arc(tipX, tipY, thick, lean + Math.PI, lean + Math.PI * 2)
    path.quadraticCurveTo(
      (x + tipX) / 2 + sideX * 0.5,
      (y + tipY) / 2,
      x + sideX,
      y + sideY + 12,
    )
    path.closePath()
  }
  puff(ctx, path, color, [x, y - size * 0.4, size * 0.95], 5)
}

function kelp(ctx: Ctx, x: number, y: number, tall: number, color: string) {
  const left: Point[] = []
  const right: Point[] = []
  for (let step = 0; step <= 9; step += 1) {
    const up = (step / 9) * tall
    const sway = Math.sin(step * 0.95 + x) * 11
    const wide = 9 * (1 - step / 10.5)
    left.push([x + sway - wide, y - up])
    right.unshift([x + sway + wide, y - up])
  }
  puff(
    ctx,
    softShape([...left, ...right]),
    color,
    [x, y - tall * 0.6, tall * 0.7],
    4,
  )
}

function lantern(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  color: string,
  glow: string,
) {
  ctx.strokeStyle = 'rgb(255 236 200 / 55%)'
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(x, y - 34 * size)
  ctx.lineTo(x, -20)
  ctx.stroke()
  puff(
    ctx,
    blob(x, y, 27 * size, 29 * size, 4, 14),
    color,
    [x, y, 27 * size],
    6,
  )
  ctx.fillStyle = glow
  ctx.fill(blob(x, y, 13 * size, 25 * size, 6, 10))
  for (const at of [-30, 26])
    cut(
      ctx,
      cutShape([
        [x - 11 * size, y + at * size],
        [x + 11 * size, y + at * size],
        [x + 9 * size, y + (at + 5) * size],
        [x - 9 * size, y + (at + 5) * size],
      ]),
      '#5a2447',
      2,
    )
}

/** Several things standing along a ridge. */
function along(
  details: Ridge,
  count: number,
  draw: (x: number, y: number, index: number, size: number) => void,
) {
  const random = dice(details.seed * 31)
  for (let index = 0; index < count; index += 1) {
    const x = ((index + random() * 0.8) / count) * TILE
    const size = 0.75 + random() * 0.55
    around(x, (at) => draw(at, ridgeY(details, x) + 8, index, size))
  }
}

const skyHills: Ridge[] = [
  { base: 500, color: '#e6b4f2', seed: 3, tall: 95 },
  { base: 522, color: '#8fe0b0', seed: 6, tall: 78 },
]
const riverHills: Ridge[] = [
  { base: 320, color: '#b5ecc9', seed: 4, tall: 150 },
  { base: 345, color: '#86dca0', seed: 7, tall: 100 },
  { base: 366, color: '#55c183', seed: 12, tall: 66 },
]
const reefHills: Ridge[] = [
  { base: 470, color: '#5aa8e8', seed: 5, tall: 190 },
  { base: 494, color: '#8a7be8', seed: 8, tall: 110 },
  { base: 520, color: '#5b4bc4', seed: 11, tall: 66 },
]
const roofHills: Ridge[] = [
  { base: 440, color: '#e2a5e4', seed: 4, tall: 90 },
  { base: 490, color: '#b688e0', seed: 7, tall: 54 },
  { base: 522, color: '#7fd3a8', seed: 9, tall: 40 },
]
const nightHills: Ridge[] = [
  { base: 430, color: '#a565cf', seed: 6, tall: 130 },
  { base: 470, color: '#6d47b5', seed: 9, tall: 96 },
]

type CloudSpot = [number, number, number]
const cloudSheet = (
  spots: CloudSpot[],
  color: string,
  under: string,
  speed = 0,
): Sheet => ({
  speed,
  top: 0,
  paint: (ctx) =>
    spots.forEach(([x, y, size]) =>
      around(x, (at) => paperCloud(ctx, at, y, size, color, under)),
    ),
})

const worlds: Record<World, Scenery> = {
  /** Islands in a lavender and pink sky. */
  sky: {
    back: (ctx, width) => {
      skyOf(ctx, width, ['#9d7bf5', '#c58cf4', '#f3a3e2', '#ffbfd2', '#ffe0c9'])
      glow(ctx, width * 0.68, 150, 50, '#fff6cf', '#ffe9c4')
      sparkles(ctx, width, 26, 260, 'rgb(255 255 255 / 85%)')
    },
    sheets: [
      cloudSheet(
        [
          [90, 120, 0.8],
          [520, 66, 0.6],
          [880, 150, 0.95],
        ],
        '#ffeef8',
        '#f0b4e6',
        0.12,
      ),
      {
        speed: 0.25,
        top: 60,
        paint: (ctx) =>
          (
            [
              [250, 262, 0.92, greens],
              [690, 210, 0.66, pinks],
              [1050, 292, 0.86, teals],
            ] as const
          ).forEach(([x, y, size, color], index) =>
            around(x, (at) => island(ctx, at, y, size, color, index * 7 + 3)),
          ),
      },
      {
        speed: 0.45,
        top: 340,
        paint: (ctx) => {
          ridge(ctx, skyHills[0]!)
          along(skyHills[1]!, 7, (x, y, index, size) =>
            bush(
              ctx,
              x,
              y,
              size * 1.2,
              [pinks, greens, teals][index % 3]!,
              index + 3,
            ),
          )
          ridge(ctx, skyHills[1]!)
        },
      },
      {
        speed: 0.7,
        top: 400,
        paint: (ctx) => {
          for (let index = 0; index < 8; index += 1)
            around(index * 150 + 40, (at) =>
              paperCloud(
                ctx,
                at,
                494 + (index % 2) * 12,
                1.05,
                '#ffffff',
                '#f7bfe4',
              ),
            )
        },
      },
    ],
  },

  /** A soft green valley in the morning. */
  river: {
    back: (ctx, width) => {
      skyOf(ctx, width, ['#6fc9f7', '#a5e3f7', '#dff8ec', '#fff8d9'])
      glow(ctx, width * 0.3, 110, 44, '#fffbe0', '#fffce8')
    },
    sheets: [
      cloudSheet(
        [
          [330, 76, 0.85],
          [800, 50, 0.7],
          [1090, 112, 0.6],
        ],
        '#ffffff',
        '#bfe6f7',
        0.06,
      ),
      { speed: 0.1, top: 100, paint: (ctx) => ridge(ctx, riverHills[0]!) },
      {
        speed: 0.18,
        top: 60,
        paint: (ctx) => {
          along(riverHills[1]!, 7, (x, y, index, size) =>
            index % 2
              ? pine(ctx, x, y, size * 1.15, '#4fbf9a')
              : starTree(
                  ctx,
                  x,
                  y,
                  size * 0.95,
                  index % 4 ? pinks : greens,
                  index + 2,
                ),
          )
          ridge(ctx, riverHills[1]!)
        },
      },
      {
        speed: 0.32,
        top: 150,
        paint: (ctx) => {
          along(riverHills[2]!, 8, (x, y, index, size) =>
            index % 3 === 1
              ? starTree(ctx, x, y, size * 1.05, teals, index + 5)
              : bush(
                  ctx,
                  x,
                  y,
                  size * 1.35,
                  index % 3 ? pinks : greens,
                  index + 5,
                ),
          )
          ridge(ctx, riverHills[2]!)
          for (let index = 0; index < 16; index += 1) {
            const x = index * 75 + 20
            around(x, (at) =>
              flower(
                ctx,
                at,
                ridgeY(riverHills[2]!, x) + 18 + (index % 3) * 8,
                6,
                berries[index % 4]!,
                '#ffb84f',
              ),
            )
          }
        },
      },
      {
        front: true,
        bottom: 70,
        speed: 0,
        top: 0,
        paint: (ctx) => {
          leaves(ctx, 4, -6, 92, 40, greens, 3)
          leaves(ctx, 66, -14, 62, 30, greens, 9)
        },
      },
    ],
  },

  /** A bright sea, with coral like sweets. */
  reef: {
    back: (ctx, width) => {
      skyOf(ctx, width, ['#9df0e6', '#54cfe8', '#4c9bef', '#6f72e6'])
      // Light from above
      ctx.fillStyle = 'rgb(255 255 255 / 15%)'
      for (const [from, wide] of [
        [0.12, 60],
        [0.36, 100],
        [0.66, 70],
        [0.86, 90],
      ] as const)
        ctx.fill(
          cutShape([
            [width * from, -5],
            [width * from + wide, -5],
            [width * from + wide * 0.4 - 60, 430],
            [width * from - wide * 0.9 - 60, 430],
          ]),
        )
      sparkles(ctx, width, 20, 330, 'rgb(255 255 255 / 60%)')
    },
    sheets: [
      { speed: 0, top: 230, paint: (ctx) => ridge(ctx, reefHills[0]!) },
      {
        speed: 0,
        top: 220,
        paint: (ctx) => {
          along(reefHills[1]!, 8, (x, y, index, size) =>
            index % 2
              ? kelp(
                  ctx,
                  x,
                  y + 6,
                  125 * size,
                  index % 4 === 1 ? '#54d6a4' : '#8be07f',
                )
              : coral(
                  ctx,
                  x,
                  y,
                  62 * size,
                  index % 4 ? '#ff8fc0' : '#ffb36b',
                  index + 2,
                ),
          )
          ridge(ctx, reefHills[1]!)
        },
      },
      {
        speed: 0,
        top: 300,
        paint: (ctx) => {
          along(reefHills[2]!, 11, (x, y, index, size) => {
            if (index % 3 === 0)
              coral(ctx, x, y, 52 * size, '#ffd35c', index + 1)
            else if (index % 3 === 1)
              puff(
                ctx,
                blob(x, y - 2, 34 * size, 27 * size, index, 14),
                '#ff86b5',
                [x, y - 4, 32 * size],
                5,
              )
            else
              puff(
                ctx,
                plumpStar(x, y - 10, 19 * size, index),
                '#ffa45c',
                [x, y - 10, 18 * size],
                4,
              )
          })
          ridge(ctx, reefHills[2]!, 12)
        },
      },
    ],
  },

  /** A little town at the end of the day. */
  rooftops: {
    back: (ctx, width) => {
      skyOf(ctx, width, ['#8f86f0', '#c492ee', '#f7a7d2', '#ffd0b8'])
      glow(ctx, width * 0.72, 190, 52, '#fff3c4', '#ffe3bd')
      sparkles(ctx, width, 18, 220, 'rgb(255 255 255 / 80%)')
    },
    sheets: [
      cloudSheet(
        [
          [190, 90, 0.8],
          [640, 60, 1],
          [990, 130, 0.7],
        ],
        '#fff0f6',
        '#eab0de',
      ),
      {
        speed: 0,
        top: 200,
        paint: (ctx) => {
          along(roofHills[0]!, 9, (x, y, index, size) =>
            house(
              ctx,
              x,
              y + 12,
              size * 1.6,
              ['#ffd9ea', '#dcd0ff'][index % 2]!,
              ['#c078d8', '#f58fb8'][index % 2]!,
              '#fff0a8',
            ),
          )
          ridge(ctx, roofHills[0]!)
        },
      },
      {
        speed: 0,
        top: 220,
        paint: (ctx) => {
          along(roofHills[1]!, 8, (x, y, index, size) =>
            index % 3 === 2
              ? starTree(ctx, x, y, size * 1.15, teals, index)
              : house(
                  ctx,
                  x,
                  y + 10,
                  size * 1.8,
                  ['#fff0dc', '#c9e8ff'][index % 2]!,
                  ['#ff8f9f', '#7d7df0'][index % 2]!,
                  '#ffd84f',
                ),
          )
          ridge(ctx, roofHills[1]!)
          ridge(ctx, roofHills[2]!, 12)
        },
      },
    ],
  },

  /** A lantern evening with a very large moon. */
  lanterns: {
    back: (ctx, width) => {
      skyOf(ctx, width, ['#4a3bb0', '#7a50cf', '#b968dc', '#f590c8', '#ffc0b8'])
      glow(ctx, width * 0.5, 205, 104, '#fff4c9', '#e9b8ff')
      sparkles(ctx, width, 46, 300, '#fff3c0')
    },
    sheets: [
      cloudSheet(
        [
          [150, 230, 0.7],
          [600, 316, 0.9],
          [980, 250, 0.75],
        ],
        '#f6d6ff',
        '#b37be0',
      ),
      { speed: 0, top: 230, paint: (ctx) => ridge(ctx, nightHills[0]!) },
      {
        speed: 0,
        top: 230,
        paint: (ctx) => {
          along(nightHills[1]!, 7, (x, y, index, size) =>
            index % 3 === 1
              ? house(
                  ctx,
                  x,
                  y + 4,
                  size * 1.1,
                  '#ffd0e6',
                  '#8a4fd0',
                  '#ffe45c',
                )
              : starTree(
                  ctx,
                  x,
                  y,
                  size * 0.9,
                  index % 3 ? nights : pinks,
                  index + 1,
                ),
          )
          ridge(ctx, nightHills[1]!, 12)
        },
      },
      {
        speed: 0,
        top: 0,
        paint: (ctx) =>
          (
            [
              [70, 74, 0.85],
              [265, 118, 0.6],
              [470, 58, 0.7],
              [700, 100, 0.8],
              [905, 60, 0.65],
              [1110, 112, 0.9],
            ] as const
          ).forEach(([x, y, size], index) =>
            around(x, (at) =>
              lantern(
                ctx,
                at,
                y,
                size,
                ['#ff7ba8', '#ffb454', '#8fd0ff'][index % 3]!,
                ['#fff0b0', '#ffe4c0'][index % 2]!,
              ),
            ),
          ),
      },
    ],
  },
}

/** Draws the scenery behind the game, or the few pieces in front of it. */
export function drawWorld(
  ctx: Ctx,
  world: World,
  width: number,
  { front = false, travel = 0 } = {},
) {
  const { back, sheets } = worlds[world]
  const w = Math.ceil(width)
  // Sheets that never move are kept as one picture, which is quicker to draw.
  const still = sheets.every(({ speed }) => speed === 0)
  if (!front) {
    const sky = getSprite(`${world}/back/${w}`, w, HEIGHT, (paint) => {
      back(paint, w)
      if (!still) return
      for (const sheet of sheets)
        for (let x = 0; x < w; x += TILE) {
          paint.save()
          paint.beginPath()
          paint.rect(x, 0, TILE, HEIGHT)
          paint.clip()
          paint.translate(x, 0)
          sheet.paint(paint)
          paint.restore()
        }
    })
    // A plain colour shows if scenery cannot be drawn.
    if (sky) stamp(ctx, sky, w / 2, HEIGHT / 2)
    else {
      ctx.fillStyle = '#9d7bf5'
      ctx.fillRect(0, 0, width, HEIGHT)
    }
  }
  if (still) return
  sheets.forEach((sheet, index) => {
    if (Boolean(sheet.front) !== front) return
    const { bottom = HEIGHT, paint, speed, top } = sheet
    const sprite = getSprite(
      `${world}/${index}`,
      TILE,
      bottom - top,
      (strip) => {
        strip.translate(0, -top)
        paint(strip)
      },
    )
    const moved = (travel * speed) % TILE
    // The leaves at the front are only in the corner.
    const end = front && speed === 0 ? 1 : width
    for (let x = -moved; x < end; x += TILE)
      stamp(ctx, sprite, x + TILE / 2, (top + bottom) / 2)
  })
}

export function drawCloud(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  stormy = false,
) {
  const sprite = getSprite(`cloud|${stormy}`, 260, 140, (paint) =>
    stormy
      ? paperCloud(paint, 125, 80, 1.15, '#a99ad8', '#5d4a9c')
      : paperCloud(paint, 125, 80, 1.15, '#ffeef8', '#f0b4e6'),
  )
  stamp(ctx, sprite, x, y, size)
}

export function drawBolt(ctx: Ctx, x: number, y: number) {
  const sprite = getSprite('bolt', 70, 90, (paint) =>
    cut(
      paint,
      cutShape([
        [40, 10],
        [14, 48],
        [32, 46],
        [22, 78],
        [56, 36],
        [37, 38],
        [52, 12],
      ]),
      '#ffd84f',
      4,
    ),
  )
  stamp(ctx, sprite, x, y)
}

/** A koi carp seen from above, swimming to the right. */
export function drawKoi(
  ctx: Ctx,
  x: number,
  y: number,
  sway: number,
  white: boolean,
) {
  const base = white ? '#fff4e2' : '#f4703f'
  const mark = white ? '#ff8a5c' : '#fff0d6'
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(sway * 0.16)
  for (const [color, shift] of [
    ['rgb(6 40 60 / 32%)', 5],
    [base, 0],
  ] as const) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(30, shift)
    ctx.quadraticCurveTo(8, shift - 15, -20, shift - 2)
    ctx.quadraticCurveTo(
      -34,
      shift - 13 + sway * 8,
      -46,
      shift - 10 + sway * 12,
    )
    ctx.quadraticCurveTo(-38, shift + sway * 8, -45, shift + 11 + sway * 12)
    ctx.quadraticCurveTo(-32, shift + 9 + sway * 8, -20, shift + 3)
    ctx.quadraticCurveTo(8, shift + 15, 30, shift)
    ctx.fill()
  }
  ctx.fillStyle = mark
  ctx.beginPath()
  ctx.ellipse(12, -3, 8, 5, 0.3, 0, Math.PI * 2)
  ctx.ellipse(-9, 3, 6, 3.6, -0.3, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/** Strips of water that slide past each other. */
export function drawWater(
  ctx: Ctx,
  width: number,
  top: number,
  travel: number,
  time: number,
) {
  const colors = ['#8ce9ee', '#5fd0ea', '#46b2e6', '#4a90dc']
  colors.forEach((color, index) => {
    // Each strip covers the bottom of the one behind it.
    const tall = index === colors.length - 1 ? HEIGHT - top - index * 36 : 70
    const sprite = getSprite(
      `river/water${index}`,
      TILE,
      tall + 20,
      (paint) => {
        const points: Point[] = []
        for (let at = -TILE; at <= TILE * 2; at += 30)
          points.push([at, 20 + ((at / 30) % 2 ? -7 : 5)])
        cut(
          paint,
          softShape([[-TILE, 700], ...points, [TILE * 2, 700]]),
          color,
          6,
        )
      },
    )
    const shift =
      travel + Math.sin(time * (0.5 + index * 0.13) + index) * 16 + index * 47
    const moved = ((shift % TILE) + TILE) % TILE
    for (let x = -moved; x < width; x += TILE)
      stamp(ctx, sprite, x + TILE / 2, top + index * 36 + tall / 2)
  })
}

export function drawStone(
  ctx: Ctx,
  x: number,
  top: number,
  width: number,
  height: number,
  face: boolean,
) {
  const w = Math.round(width)
  const sprite = getSprite(
    ['stone', w, Math.round(height), face].join('|'),
    w + 60,
    height + 60,
    (paint) => {
      const left = 30
      const right = 30 + w
      const base = height + 80
      cut(
        paint,
        cutShape([
          [left + 5, 40],
          [right - 4, 38],
          [right + 2, base],
          [left - 3, base],
        ]),
        '#c3a9e2',
        7,
      )
      // Side in shadow, then the flat face where the words go.
      paint.fillStyle = '#9479bd'
      paint.fill(
        cutShape([
          [right - 13, 40],
          [right - 4, 38],
          [right + 2, base],
          [right - 9, base],
        ]),
      )
      if (face)
        cut(
          paint,
          cutShape([
            [left + 9, 56],
            [right - 17, 54],
            [right - 15, height + 20],
            [left + 7, height + 22],
          ]),
          '#fffaf0',
          2,
        )
      // Moss hangs over the top edge.
      const moss: Point[] = [
        [left - 7, 34],
        [left + 6, 24],
      ]
      const steps = Math.max(3, Math.round(w / 26))
      for (let index = 1; index < steps; index += 1)
        moss.push([left + (w * index) / steps, 21 + (index % 2) * 4])
      moss.push([right - 4, 24], [right + 8, 35])
      for (let index = steps; index >= 0; index -= 1)
        moss.push([left + (w * index) / steps, index % 2 ? 57 : 43])
      puff(paint, softShape(moss), '#7bdc7f', [left + w / 2, 34, w * 0.55], 4)
      if (w > 100) {
        flower(paint, left + 13, 32, 7, '#ff9fae', '#ffe27a')
        puff(
          paint,
          plumpStar(right - 12, 30, 9, 0.2),
          '#ffe45c',
          [right - 12, 30, 9],
          2,
        )
      }
    },
  )
  stamp(ctx, sprite, x, top + height / 2)
}
