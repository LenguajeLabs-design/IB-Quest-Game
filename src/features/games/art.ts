import { costumeArt } from '../costumes/costumeArt'
import type { CostumeId } from '../costumes/costumes'
import type { Paint, Spark } from './Game'

type Lines = {
  home: string[]
  homeSize: number
  main: string[]
  size: number
}
const layouts = new Map<string, Lines>()

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  // Chinese has no spaces, so a line can break after any character.
  const chinese = /[\u4e00-\u9fff]/.test(text)
  const words = chinese
    ? (text.match(/[A-Za-z0-9“”„]+\s?|[^A-Za-z0-9“”„][，。！？：]?/g) ?? [text])
    : text.split(' ')
  const gap = chinese ? '' : ' '
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const longer = line ? `${line}${gap}${word}` : word
    if (line && ctx.measureText(longer).width > width) {
      lines.push(line)
      line = word
    } else {
      line = longer
    }
  }
  if (line) lines.push(line)
  return lines
}

/** Draws English with the home language under it, as large as will fit. */
export function textBox(
  { ctx, font, home }: Paint,
  text: string,
  box: {
    color?: string
    height: number
    size?: number
    width: number
    x: number
    y: number
  },
) {
  const { color = '#102c50', height, size: largest = 22, width, x, y } = box
  const homeLine = home(text)
  const boxWidth = Math.round(width)
  const key = [text, homeLine, boxWidth, Math.round(height), largest].join('|')
  let layout = layouts.get(key)
  if (!layout) {
    for (let size = largest; size >= 9; size -= 1) {
      const homeSize = Math.max(9, size * 0.84)
      ctx.font = `800 ${size}px ${font}`
      const main = wrap(ctx, text, boxWidth)
      const widest = Math.max(...main.map((l) => ctx.measureText(l).width))
      ctx.font = `600 ${homeSize}px ${font}`
      const under = homeLine ? wrap(ctx, homeLine, boxWidth) : []
      const widestHome = Math.max(
        0,
        ...under.map((l) => ctx.measureText(l).width),
      )
      layout = { main, home: under, size, homeSize }
      const tall =
        main.length * size * 1.18 +
        under.length * homeSize * 1.22 +
        (under.length ? 4 : 0)
      if (widest <= boxWidth && widestHome <= boxWidth && tall <= height) break
    }
    if (!layout) return
    if (layouts.size > 300) layouts.clear()
    layouts.set(key, layout)
  }

  const { home: under, homeSize, main, size } = layout
  const tall =
    main.length * size * 1.18 +
    under.length * homeSize * 1.22 +
    (under.length ? 4 : 0)
  let lineY = y + height / 2 - tall / 2
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `800 ${size}px ${font}`
  for (const line of main) {
    ctx.fillText(line, x + width / 2, lineY + size * 0.59)
    lineY += size * 1.18
  }
  lineY += 4
  ctx.font = `600 ${homeSize}px ${font}`
  for (const line of under) {
    ctx.fillText(line, x + width / 2, lineY + homeSize * 0.61)
    lineY += homeSize * 1.22
  }
}

export function roundBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill?: string | CanvasGradient,
  stroke?: string,
  lineWidth = 4,
) {
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill()
  }
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = lineWidth
    ctx.stroke()
  }
}

/** Fills a box with a photo, cropping the edges. */
export function drawPhoto(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement | undefined,
  x: number,
  y: number,
  width: number,
  height: number,
  radius = 0,
) {
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
  ctx.clip()
  ctx.fillStyle = '#9ccfe0'
  ctx.fillRect(x, y, width, height)
  if (image) {
    const scale = Math.max(
      width / image.naturalWidth,
      height / image.naturalHeight,
    )
    const drawnWidth = image.naturalWidth * scale
    const drawnHeight = image.naturalHeight * scale
    ctx.drawImage(
      image,
      x + (width - drawnWidth) / 2,
      y + (height - drawnHeight) / 2,
      drawnWidth,
      drawnHeight,
    )
  }
  ctx.restore()
}

export function sky(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  top: string,
  bottom: string,
) {
  const fill = ctx.createLinearGradient(0, 0, 0, height)
  fill.addColorStop(0, top)
  fill.addColorStop(1, bottom)
  ctx.fillStyle = fill
  ctx.fillRect(0, 0, width, height)
}

export function hills(
  ctx: CanvasRenderingContext2D,
  width: number,
  base: number,
  tall: number,
  shift: number,
  color: string,
) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, 600)
  for (let x = 0; x <= width + 20; x += 20) {
    const at = x + shift
    ctx.lineTo(
      x,
      base -
        tall * (0.5 + 0.35 * Math.sin(at / 130) + 0.15 * Math.sin(at / 47)),
    )
  }
  ctx.lineTo(width + 20, 600)
  ctx.fill()
}

function ellipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
  turn = 0,
) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(x, y, width, height, turn, 0, Math.PI * 2)
  ctx.fill()
}

export function cloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color = 'rgb(255 255 255 / 80%)',
) {
  for (const [dx, dy, r] of [
    [-34, 6, 20],
    [-10, -6, 27],
    [18, 0, 24],
    [40, 8, 16],
  ] as const)
    ellipse(ctx, x + dx * size, y + dy * size, r * size, r * size * 0.82, color)
}

export function leaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  turn: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(turn)
  ctx.beginPath()
  ctx.moveTo(-size, 0)
  ctx.quadraticCurveTo(0, -size * 0.9, size, 0)
  ctx.quadraticCurveTo(0, size * 0.9, -size, 0)
  ctx.fillStyle = '#a9e34b'
  ctx.fill()
  ctx.strokeStyle = '#2f7d32'
  ctx.lineWidth = 2.5
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(-size * 0.8, 0)
  ctx.lineTo(size * 0.7, 0)
  ctx.stroke()
  ctx.restore()
}

export function star(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
) {
  ctx.fillStyle = color
  ctx.beginPath()
  for (let point = 0; point < 10; point += 1) {
    const reach = point % 2 ? size * 0.45 : size
    const angle = (point / 10) * Math.PI * 2 - Math.PI / 2
    ctx.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach)
  }
  ctx.fill()
}

export function drawSparks({ calm, ctx }: Paint, sparks: Spark[]) {
  if (calm) return
  for (const { color, life, x, y } of sparks)
    star(ctx, x, y, 4 + life * 9, color)
}

/** Panda, looking right. `x` and `y` are the middle of his body. */
export function drawPanda(
  ctx: CanvasRenderingContext2D,
  pose: {
    angle?: number
    blink?: boolean
    costume?: CostumeId
    legs?: number
    mood?: 'happy' | 'oops'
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
    costume = 'explorer',
    legs = 0,
    mood = 'happy',
    mouth = 0,
    size = 1,
    squash = 1,
    tail = 0,
    x,
    y,
  } = pose
  const outfit = costumeArt[costume]
  const rust = '#d2602a'
  const dark = '#4a2417'
  const cream = '#fff1dc'
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(size * squash, size / squash)

  // A thick tail with rings, from the back of the body.
  const rings = 9
  for (let ring = rings; ring >= 0; ring -= 1) {
    const along = ring / rings
    ellipse(
      ctx,
      -16 - along * 36,
      14 - Math.sin(along * 2.2 + tail) * 17 * along - along * 6,
      9.5 - along * 1.5,
      9.5 - along * 1.5,
      ring === rings ? dark : ring % 3 === 1 ? '#f3a56b' : rust,
    )
  }

  outfit.back?.(ctx, tail)
  ellipse(ctx, -9, 29 - legs * 4, 7, 9, dark, -legs * 0.8)
  ellipse(ctx, 10, 29 + legs * 2, 7, 9, dark, -legs * 0.8)
  ellipse(ctx, 0, 14, 20, 19, rust)
  ellipse(ctx, 6, 17, 12, 13, dark)
  ellipse(ctx, 18, 12 - legs * 6, 6, 10, dark, -0.9 - legs * 0.4)

  outfit.body?.(ctx, tail)

  // Ears and head
  ellipse(ctx, -17, -37, 10, 11, dark, -0.4)
  ellipse(ctx, 19, -37, 10, 11, dark, 0.4)
  ellipse(ctx, -17, -36, 6.5, 7.5, cream, -0.4)
  ellipse(ctx, 19, -36, 6.5, 7.5, cream, 0.4)
  ellipse(ctx, 1, -20, 27, 22, rust)
  ellipse(ctx, -17, -13, 9, 10, cream, 0.4)
  ellipse(ctx, 21, -13, 8, 10, cream, -0.4)
  ellipse(ctx, -8, -30, 5, 3.5, cream, -0.4)
  ellipse(ctx, 14, -30, 5, 3.5, cream, 0.4)
  ellipse(ctx, 4, -10, 13, 9.5, cream)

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
    ellipse(ctx, -7, -21, 4.6, 5.6, '#21100a')
    ellipse(ctx, 14, -21, 4.6, 5.6, '#21100a')
    ellipse(ctx, -5.5, -23, 1.7, 1.9, 'white')
    ellipse(ctx, 15.5, -23, 1.7, 1.9, 'white')
  }
  if (mouth > 0.05) {
    ellipse(ctx, 7, -7, 4 + mouth * 9, 2 + mouth * 11, '#6b1f1f')
    ellipse(ctx, 7, -3 + mouth * 3, 2 + mouth * 5, 1 + mouth * 4, '#ff8a8a')
  } else {
    ctx.strokeStyle = '#4a2417'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(4, -10, 5, 0.3, Math.PI - 0.3)
    ctx.stroke()
  }
  ellipse(ctx, 5, -14 - mouth * 4, 4.2, 3, '#21100a')
  outfit.top?.(ctx, tail)
  ctx.restore()
}
