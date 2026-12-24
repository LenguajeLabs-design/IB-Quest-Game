import { places } from '../../content/places'
import type { PlaceId, PlaceWord } from '../../content/schemas/places'
import { loadStars } from '../games/gameStars'
import { challengeWords, type ChallengeWord } from '../river/challengeRounds'
import { loadProgress } from '../river/progress'

type WordCard = Pick<PlaceWord, 'icon' | 'id' | 'meaning' | 'photo' | 'word'>
export type WordSetId = 'river' | PlaceId

const riverIcons: Record<string, string> = {
  'central-idea': '💡',
  'lines-of-inquiry': '🌊',
  'tuning-in': '📻',
  'finding-out': '🔎',
  'sorting-out': '🗂️',
  'going-further': '🚀',
  'making-conclusions': '🧠',
  'taking-action': '🙌',
}

/** Every word in the game, grouped by the place that teaches it. */
export const wordSets = [
  {
    id: 'river' as WordSetId,
    name: 'Inquiry River',
    wordsName: 'Inquiry words',
    icon: '🌊',
    path: '/river',
    words: challengeWords.map(({ id, meaning, word }): WordCard => ({
      id,
      icon: riverIcons[id] ?? '⭐',
      meaning,
      word,
    })),
  },
  ...places.map(({ icon, id, name, trails, wordsName }) => ({
    id: id as WordSetId,
    name,
    wordsName,
    icon,
    path: `/places/${id}`,
    words: trails.flatMap(({ words }): WordCard[] => words),
  })),
]

export const wordTotal = wordSets.reduce(
  (sum, { words }) => sum + words.length,
  0,
)

/** A word is collected once the child has played the part that teaches it. */
export function collectedWords(): Set<string> {
  const { challengeBest, completed, strays } = loadProgress()
  const stars = loadStars()
  return new Set([
    ...completed,
    ...strays.completed,
    ...(challengeBest === null ? [] : challengeWords.map(({ id }) => id)),
    ...places
      .flatMap(({ trails }) => trails)
      .filter(({ id }) => stars[id])
      .flatMap(({ words }) => words.map(({ id }) => id)),
  ])
}

export type SkyWords = { label: string; words: ChallengeWord[] }

/** The words Panda flies with. Places use a story in place of a teacher. */
export function getSkyWords(id: WordSetId = 'river'): SkyWords {
  const place = places.find((item) => item.id === id)
  if (!place) return { label: 'Your teacher says', words: challengeWords }
  return {
    label: place.question,
    words: place.trails.flatMap(({ words }) =>
      words.map(({ clue, id: wordId, meaning, word }) => ({
        id: wordId,
        word,
        meaning,
        action: word,
        teacherSays: [clue],
      })),
    ),
  }
}
