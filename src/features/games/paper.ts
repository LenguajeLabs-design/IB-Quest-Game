/** Tools for scenery that looks cut from paper: uneven edges, grain, shadows. */

type Ctx = CanvasRenderingContext2D
export type Point = [number, number]

/** Scenery is drawn once, larger than it is shown, and then copied. */
const DETAIL = 2

/** The same "random" numbers every time, so scenery never jumps about. */
export function dice(seed: number) {
  let state = seed * 7919 + 13
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

/** A closed shape with soft corners at every point. */
export function softShape(points: Point[]) {
  const path = new Path2D()
  points.forEach(([x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length] ?? [x, y]
    const middleX = (x + nextX) / 2
    const middleY = (y + nextY) / 2
    if (index === 0) {
      const [lastX, lastY] = points.at(-1) ?? [x, y]
      path.moveTo((lastX + x) / 2, (lastY + y) / 2)
    }
    path.quadraticCurveTo(x, y, middleX, middleY)
  })
  path.closePath()
  return path
}

/** A closed shape with straight cuts between its points. */
export function cutShape(points: Point[]) {
  const path = new Path2D()
  points.forEach(([x, y]) => path.lineTo(x, y))
  path.closePath()
  return path
}

/** A round shape that somebody cut out by hand. */
export function blob(
  x: number,
  y: number,
  width: number,
  height: number,
  seed = 1,
  corners = 11,
) {
  const random = dice(seed)
  return softShape(
    Array.from({ length: corners }, (_, index): Point => {
      const angle = (index / corners) * Math.PI * 2
      const reach = 0.97 + random() * 0.13
      return [
        x + Math.cos(angle) * width * reach,
        y + Math.sin(angle) * height * reach,
      ]
    }),
  )
}

/** One piece of paper, lying a little above the piece behind it. */
export function cut(ctx: Ctx, path: Path2D, color: string, lift = 6) {
  ctx.save()
  ctx.shadowColor = 'rgb(74 32 120 / 34%)'
  ctx.shadowBlur = lift * 2 * DETAIL
  ctx.shadowOffsetX = lift * 0.3 * DETAIL
  ctx.shadowOffsetY = lift * 0.55 * DETAIL
  ctx.fillStyle = color
  ctx.fill(path)
  ctx.restore()
  // Light catches the edge of the paper.
  ctx.save()
  ctx.clip(path)
  ctx.translate(0.6, 1.4)
  ctx.strokeStyle = 'rgb(255 255 255 / 30%)'
  ctx.lineWidth = 2
  ctx.stroke(path)
  ctx.restore()
}

/** Round and soft: bright where the light falls, and darker underneath. */
export function puff(
  ctx: Ctx,
  path: Path2D,
  color: string,
  [x, y, size]: [number, number, number],
  lift = 5,
) {
  cut(ctx, path, color, lift)
  const light = ctx.createRadialGradient(
    x - size * 0.35,
    y - size * 0.45,
    size * 0.05,
    x,
    y,
    size * 1.25,
  )
  light.addColorStop(0, 'rgb(255 255 255 / 62%)')
  light.addColorStop(0.4, 'rgb(255 255 255 / 12%)')
  light.addColorStop(0.68, 'rgb(90 30 140 / 0%)')
  light.addColorStop(1, 'rgb(90 30 140 / 30%)')
  ctx.fillStyle = light
  ctx.fill(path)
}

/** The outline of a plump star with round points. */
export function plumpStar(x: number, y: number, size: number, turn = 0) {
  const points: Point[] = []
  for (let index = 0; index < 5; index += 1) {
    const at = (index / 5) * Math.PI * 2 - Math.PI / 2 + turn
    // Two corners close together make one round point.
    for (const side of [-0.17, 0.17])
      points.push([
        x + Math.cos(at + side) * size * 1.06,
        y + Math.sin(at + side) * size * 1.06,
      ])
    points.push([
      x + Math.cos(at + Math.PI / 5) * size * 0.52,
      y + Math.sin(at + Math.PI / 5) * size * 0.52,
    ])
  }
  return softShape(points)
}

let grainTile: HTMLCanvasElement | undefined

function getGrain() {
  if (grainTile) return grainTile
  const tile = document.createElement('canvas')
  const size = 300
  tile.width = size
  tile.height = size
  const ctx = tile.getContext('2d')
  if (!ctx) return undefined
  const random = dice(5)
  const speckles = ctx.createImageData(size, size)
  for (let at = 0; at < speckles.data.length; at += 4) {
    const light = random() > 0.5 ? 255 : 0
    speckles.data.fill(light, at, at + 3)
    speckles.data[at + 3] = random() * 11
  }
  ctx.putImageData(speckles, 0, 0)
  // Fibres
  for (let index = 0; index < 130; index += 1) {
    const x = random() * size
    const y = random() * size
    ctx.strokeStyle = index % 2 ? 'rgb(255 255 255 / 7%)' : 'rgb(0 0 0 / 3%)'
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(
      x + random() * 14 - 7,
      y + random() * 14 - 7,
      x + random() * 26 - 13,
      y + random() * 26 - 13,
    )
    ctx.stroke()
  }
  grainTile = tile
  return tile
}

/** Rubs paper grain into everything drawn so far. */
function rubGrain(ctx: Ctx) {
  const tile = getGrain()
  const pattern = tile && ctx.createPattern(tile, 'repeat')
  if (!pattern) return
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalCompositeOperation = 'source-atop'
  ctx.fillStyle = pattern
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.restore()
}

type Sprite = { canvas: HTMLCanvasElement; height: number; width: number }
const sprites = new Map<string, Sprite>()
const MOST_SPRITES = 48

/** Forgets the scenery of other worlds, because iPads have little memory. */
export function keepSprites(prefix: string) {
  for (const key of sprites.keys())
    if (key.includes('/') && !key.startsWith(prefix)) sprites.delete(key)
}

/** A piece of scenery that is drawn the first time and then remembered. */
export function getSprite(
  key: string,
  width: number,
  height: number,
  draw: (ctx: Ctx) => void,
): Sprite | undefined {
  const known = sprites.get(key)
  if (known) return known
  if (typeof Path2D === 'undefined') return undefined
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width * DETAIL)
  canvas.height = Math.ceil(height * DETAIL)
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  ctx.scale(DETAIL, DETAIL)
  draw(ctx)
  rubGrain(ctx)
  if (sprites.size >= MOST_SPRITES) {
    const oldest = [...sprites.keys()].find((name) => !name.includes('/'))
    if (oldest) sprites.delete(oldest)
  }
  const sprite = { canvas, height, width }
  sprites.set(key, sprite)
  return sprite
}

/** Copies a sprite with its middle at `x` and `y`. */
export function stamp(
  ctx: Ctx,
  sprite: Sprite | undefined,
  x: number,
  y: number,
  size = 1,
  turn = 0,
) {
  if (!sprite) return
  const { canvas, height, width } = sprite
  ctx.save()
  ctx.translate(x, y)
  if (turn) ctx.rotate(turn)
  ctx.drawImage(
    canvas,
    (-width / 2) * size,
    (-height / 2) * size,
    width * size,
    height * size,
  )
  ctx.restore()
}

const PAD = 22

/** A sheet of paper that was cut by hand, for words to sit on. */
export function paperCard(
  ctx: Ctx,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
  { lift = 6, seed = 1, tape = '' } = {},
) {
  const w = Math.round(width)
  const h = Math.round(height)
  const sprite = getSprite(
    ['card', w, h, color, lift, seed, tape].join('|'),
    w + PAD * 2,
    h + PAD * 2,
    (paint) => {
      const random = dice(seed + 3)
      const off = () => random() * 5 - 1
      const left = PAD
      const top = PAD
      const right = PAD + w
      const bottom = PAD + h
      cut(
        paint,
        cutShape([
          [left + off(), top + off()],
          [left + w * 0.45, top - off() * 0.4],
          [right - off(), top + off()],
          [right - off() * 0.4, top + h * 0.6],
          [right - off(), bottom - off()],
          [left + w * 0.6, bottom + off() * 0.3],
          [left + off(), bottom - off()],
          [left + off() * 0.4, top + h * 0.4],
        ]),
        color,
        lift,
      )
      if (!tape) return
      paint.translate(left + w / 2, top)
      paint.rotate(-0.06)
      paint.globalAlpha = 0.86
      cut(
        paint,
        cutShape([
          [-26, -9],
          [-22, -3],
          [-27, 3],
          [-23, 9],
          [25, 8],
          [22, 2],
          [27, -4],
          [23, -9],
        ]),
        tape,
        2,
      )
    },
  )
  stamp(ctx, sprite, x + width / 2, y + height / 2)
}

/** A cloud with room for words. Its edge is a row of round bumps. */
export function cloudCard(
  ctx: Ctx,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
  under: string,
) {
  const w = Math.round(width)
  const h = Math.round(height)
  const outline = (inset: number) => {
    const path = new Path2D()
    const bumps = Math.max(4, Math.round(w / 62))
    const step = (w - h * 0.5) / bumps
    const start = PAD + h * 0.25
    for (let index = 0; index <= bumps; index += 1) {
      const wave = 0.8 + 0.2 * Math.sin(index * 2.4 + h)
      const reach = h * 0.27 * wave - inset
      const at = start + index * step
      for (const down of [h * 0.27, h * 0.73]) {
        path.moveTo(at + reach, PAD + down)
        path.arc(at, PAD + down, reach, 0, Math.PI * 2)
      }
    }
    path.roundRect(
      PAD + h * 0.05 + inset,
      PAD + h * 0.18 + inset,
      w - h * 0.1 - inset * 2,
      h * 0.64 - inset * 2,
      h * 0.3,
    )
    return path
  }
  const sprite = getSprite(
    ['cloudcard', w, h, color].join('|'),
    w + PAD * 2,
    h + PAD * 2,
    (paint) => {
      cut(paint, outline(0), under, 7)
      paint.fillStyle = color
      paint.translate(0, -2)
      paint.fill(outline(5))
    },
  )
  stamp(ctx, sprite, x + width / 2, y + height / 2)
}

/** A plump, shiny star. One that is not won yet is only an outline. */
export function shinyStar(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  won = true,
  turn = 0,
) {
  const room = 130
  const sprite = getSprite(`star|${won}`, room, room, (paint) => {
    const path = plumpStar(room / 2, room / 2, 50)
    if (won) {
      puff(paint, path, '#ffc62e', [room / 2, room / 2, 44], 7)
      paint.strokeStyle = '#fff3b0'
    } else {
      paint.fillStyle = 'rgb(255 255 255 / 30%)'
      paint.fill(path)
      paint.setLineDash([7, 7])
      paint.strokeStyle = 'rgb(255 255 255 / 90%)'
    }
    paint.lineWidth = 3
    paint.stroke(path)
  })
  stamp(ctx, sprite, x, y, size / 50, turn)
}

/** A bubble with a line of light in it. */
export function bubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  ctx.fillStyle = 'rgb(214 250 244 / 17%)'
  ctx.strokeStyle = 'rgb(236 255 246 / 80%)'
  ctx.lineWidth = Math.max(1.5, size / 22)
  ctx.beginPath()
  ctx.arc(x, y, size, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y, size * 0.76, Math.PI * 1.1, Math.PI * 1.42)
  ctx.stroke()
}
