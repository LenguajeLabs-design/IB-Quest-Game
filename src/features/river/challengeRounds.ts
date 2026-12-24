import type { PhotoId } from '../../content/data/photos'
import { riverContent } from '../../content/river'
import type { RiverOption } from '../../content/schemas/river'

const words = [...riverContent.stops, ...riverContent.laterStops]

export const challengeWords = riverContent.challenge.map((item) => {
  const word = words.find(({ id }) => id === item.id)
  if (!word) throw new Error(`Unknown challenge word: ${item.id}`)
  return { ...item, word: word.word, meaning: word.meaning }
})

export type ChallengeWord = (typeof challengeWords)[number]
export type ChallengeRound = {
  options: (RiverOption & { photo: PhotoId })[]
  teacherSays: string
  word: ChallengeWord
}

export function shuffle<T>(items: readonly T[]): T[] {
  return items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item)
}

/** One question: something a teacher says, and three things a child could do. */
export function makeRound(word: ChallengeWord): ChallengeRound {
  const others = shuffle(challengeWords.filter(({ id }) => id !== word.id))
  return {
    word,
    teacherSays: shuffle(word.teacherSays)[0] ?? word.word,
    options: shuffle([word, ...others.slice(0, 2)]).map((option) => ({
      id: option.id,
      photo: option.photo,
      text: option.action,
      correct: option.id === word.id,
      feedback: option.word,
    })),
  }
}
