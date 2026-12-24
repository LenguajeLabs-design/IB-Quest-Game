import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

/** Saves every line that needs a recording: `pnpm voice:lines lines.json`. */
const target = process.argv[2]
if (!target) throw new Error('Name a file for the lines.')

const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
})
const { getVoiceLines } = await server.ssrLoadModule(
  '/src/features/voice/voiceLines.ts',
)
const { voiceFile } = await server.ssrLoadModule('/src/lib/voiceFile.ts')
const lines = (getVoiceLines() as { language: string; text: string }[]).map(
  (line) => ({ ...line, file: voiceFile(line.text, line.language) as string }),
)
await server.close()
writeFileSync(target, JSON.stringify(lines, null, 1))
console.log(`${lines.length} lines`)
