import { describe, expect, it } from 'vitest'
import { riverData } from '../../content/data/river'
import { riverContentTranslations } from '../../content/data/river-translations'
import { straysData } from '../../content/data/strays'
import { splitPrompt } from './splitPrompt'

describe('splitPrompt', () => {
  const prompts = [...riverData.stops, ...straysData.stops].map(
    ({ say }) => say.prompt,
  )

  it('finds the notes and the question', () => {
    expect(
      splitPrompt('Look: “Rain falls” and “Rivers run.” Asks: “Why?”'),
    ).toEqual({ notes: ['Rain falls', 'Rivers run'], question: 'Why?' })
    expect(splitPrompt('Why?')).toEqual({ notes: [], question: 'Why?' })
  })

  it.each(prompts)('splits every language the same way: %s', (prompt) => {
    const { notes, question } = splitPrompt(prompt)
    expect(question).toMatch(/\?$/)
    const lines = Object.values(riverContentTranslations[prompt] ?? {})
    expect(lines).toHaveLength(3)
    for (const line of lines) {
      const home = splitPrompt(line)
      expect(home.notes).toHaveLength(notes.length)
      expect(home.question).toMatch(/[?？]$/)
    }
  })
})
