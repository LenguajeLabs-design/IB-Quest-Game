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

export function ellipse(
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
  // Two halves of green paper, folded down the middle.
  ctx.fillStyle = 'rgb(30 20 50 / 25%)'
  ctx.translate(1, 4)
  ctx.fill()
  ctx.translate(-1, -4)
  ctx.fillStyle = '#4cc27a'
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(-size, 0)
  ctx.quadraticCurveTo(0, -size * 0.9, size, 0)
  ctx.fillStyle = '#c0f07f'
  ctx.fill()
  ctx.strokeStyle = '#e6f7b8'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(-size * 1.25, 0)
  ctx.lineTo(size * 0.8, 0)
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

/** The striped kite that holds Panda up. */
export function drawKite(ctx: CanvasRenderingContext2D, time: number) {
  const flap = Math.sin(time * 9) * 3
  ctx.strokeStyle = '#7a4aa0'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(-50, -57 + flap)
  ctx.lineTo(0, 8)
  ctx.lineTo(50, -57 + flap)
  ctx.stroke()
  const panels = ['#ff7ba8', '#ffd84f', '#5fd6c0', '#ffffff', '#9d7bf5']
  const edge = (index: number) => -65 + index * 26
  const hem = (index: number) =>
    -58 + (index % 2 ? 7 : 0) + flap * (index % 2 ? 0.3 : 1)
  for (const shadow of [true, false]) {
    ctx.save()
    if (shadow) ctx.translate(2, 6)
    panels.forEach((color, index) => {
      ctx.fillStyle = shadow ? 'rgb(40 15 50 / 26%)' : color
      ctx.beginPath()
      ctx.moveTo(edge(index), hem(index))
      ctx.quadraticCurveTo(edge(index) * 0.95, -104, 0, -114)
      ctx.quadraticCurveTo(
        edge(index + 1) * 0.95,
        -104,
        edge(index + 1),
        hem(index + 1),
      )
      ctx.quadraticCurveTo(
        (edge(index) + edge(index + 1)) / 2,
        -66,
        edge(index),
        hem(index),
      )
      ctx.fill()
    })
    ctx.restore()
  }
}
