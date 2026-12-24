/// <reference types="node" />
import { existsSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { voiceFile } from '../../lib/voiceFile'
import { getVoiceLines } from './voiceLines'

describe('recorded voices', () => {
  const lines = getVoiceLines()
  const files = lines.map(({ language, text }) => voiceFile(text, language))

  it('gives every line its own file name', () => {
    expect(new Set(files).size).toBe(lines.length)
  })

  // If this fails, some words changed. See docs/VOICES.md to record them.
  it('has a recording of every line', () => {
    const missing = lines.filter(
      (_, index) => !existsSync(`public/${files[index]}`),
    )
    expect(missing.map(({ text }) => text)).toEqual([])
  })

  it('keeps no recordings that are not used', () => {
    const saved = ['de', 'en', 'ko', 'zh'].flatMap((language) =>
      readdirSync(`public/voice/${language}`).map(
        (name) => `voice/${language}/${name}`,
      ),
    )
    expect(saved.filter((name) => !files.includes(name))).toEqual([])
  })
})
