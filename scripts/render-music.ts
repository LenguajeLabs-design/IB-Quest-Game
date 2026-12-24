import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { createServer } from 'vite'

/**
 * Plays the tune in src/lib/tune.ts and saves it as public/music/theme.m4a:
 * `pnpm music:render`. Needs ffmpeg. The recording starts in the second time
 * round, so the echo of the end is already there when it loops.
 */
const server = await createServer({ server: { host: '127.0.0.1', port: 4207 } })
await server.listen()
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('http://127.0.0.1:4207/')
const sound = await page.evaluate(`(async () => {
  const tune = await import('/src/lib/tune.ts')
  const rate = 32000
  const count = tune.bars.length
  const early = 2
  const skip = early * tune.BAR_SECONDS
  const wanted = count * tune.BAR_SECONDS + 1
  const context = new OfflineAudioContext(2, rate * (skip + wanted), rate)
  const room = tune.createRoom(context, context.destination)
  for (let bar = -early; bar <= count; bar += 1)
    tune.playBar(context, room, bar + count, (bar + early) * tune.BAR_SECONDS)
  const buffer = await context.startRendering()
  const sides = [0, 1].map((side) =>
    buffer.getChannelData(side).subarray(Math.round(skip * rate)),
  )
  const peak = sides.flat().reduce(
    (most, side) => side.reduce((high, value) => Math.max(high, Math.abs(value)), most),
    0,
  )
  const mixed = new Int16Array(sides[0].length * 2)
  mixed.forEach((_, index) => {
    mixed[index] = (sides[index % 2][index >> 1] / peak) * 0.9 * 32767
  })
  const bytes = new Uint8Array(mixed.buffer)
  let text = ''
  for (let start = 0; start < bytes.length; start += 30000)
    text += String.fromCharCode(...bytes.subarray(start, start + 30000))
  return btoa(text)
})()`)
await browser.close()
await server.close()

writeFileSync('theme.raw', Buffer.from(String(sound), 'base64'))
execFileSync('ffmpeg', [
  ...'-v error -y -f s16le -ar 32000 -ac 2 -i theme.raw'.split(' '),
  ...'-c:a aac -b:a 80k -movflags +faststart -map_metadata -1'.split(' '),
  'public/music/theme.m4a',
])
rmSync('theme.raw')
