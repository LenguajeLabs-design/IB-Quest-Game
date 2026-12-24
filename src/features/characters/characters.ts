import type { HomeLanguage } from '../../content/homeLanguages'

type Language = HomeLanguage | 'en'

/**
 * Who the player can be. To add a character, add it here and draw it in
 * `characterArt.ts`. Then record its lines, as docs/VOICES.md explains.
 */
export const characters = [
  {
    id: 'panda',
    names: { en: 'Panda', 'zh-Hans': '熊猫', ko: '판다', de: 'Panda' },
  },
  {
    id: 'turtle',
    names: { en: 'Turtle', 'zh-Hans': '海龟', ko: '거북이', de: 'Schildi' },
  },
] as const satisfies { id: string; names: Record<Language, string> }[]

export type CharacterId = (typeof characters)[number]['id']

/** The game is written about Panda, who is “he”. Turtle is “she”. */
const pandaNames = characters[0].names
const sheWords: Record<Language, [RegExp, (word: string) => string]> = {
  en: [
    /\b(himself|him|his|he)\b/gi,
    (word) =>
      ({ himself: 'herself', him: 'her', his: 'her', he: 'she' })[word] ?? word,
  ],
  'zh-Hans': [/(?<!其)他/g, () => '她'],
  ko: [/$^/g, (word) => word],
  de: [
    /(?<!\p{L})(er|sein(?:e[mnrs]?)?)(?!\p{L})/giu,
    (word) => (word === 'er' ? 'sie' : word.replace('sein', 'ihr')),
  ],
}

/** Tells a line about Panda with another character. Other lines stay the same. */
export function retell(id: CharacterId, text: string, language: Language) {
  const names = characters.find((character) => character.id === id)?.names
  const panda = pandaNames[language]
  if (!names || id === 'panda' || !text.includes(panda)) return text
  const [words, change] = sheWords[language]
  return text
    .replace(words, (word) => {
      const changed = change(word.toLowerCase())
      return /^\p{Lu}/u.test(word)
        ? changed.charAt(0).toUpperCase() + changed.slice(1)
        : changed
    })
    .replaceAll(panda, names[language])
}
