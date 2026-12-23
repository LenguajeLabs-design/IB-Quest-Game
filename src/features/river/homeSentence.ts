import type { HomeLanguage } from '../../content/homeLanguages'

export function joinHome(
  first: string | undefined,
  second: string | undefined,
  separator = ' ',
) {
  return first && second ? `${first}${separator}${second}` : undefined
}

type SentencePart = {
  ending: string | undefined
  newSentence: boolean
  starter: string | undefined
}

/** Joins sentence parts using the punctuation each language expects. */
export function homeSentence(language: HomeLanguage, parts: SentencePart[]) {
  const chinese = language === 'zh-Hans'
  const stop = chinese ? '。' : '.'
  const comma = chinese ? '，' : ', '
  const space = chinese ? '' : ' '
  let sentence = ''

  for (const { ending, newSentence, starter } of parts) {
    if (!starter || !ending) return undefined
    if (sentence) sentence += newSentence ? `${stop}${space}` : comma
    sentence += `${starter}${space}${ending}`
  }

  // Korean endings that are full clauses need a break, not a comma.
  if (language === 'ko') sentence = sentence.replace(/(요|지), /g, '$1. ')
  return `${sentence}${stop}`
}
