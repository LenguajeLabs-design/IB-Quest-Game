import { riverContent } from '../../content/river'
import { challengeWords, shuffle } from '../river/challengeRounds'

const sorting = riverContent.stops.find(({ id }) => id === 'sorting-out')
if (!sorting) throw new Error('The games need the Sorting out stop.')

export const lines = sorting.sort.buckets
export const notes = [...sorting.sort.cards, ...riverContent.gameNotes]
export type Note = (typeof notes)[number]

export const cycle = riverContent.cycle.map(({ id }) => {
  const step = challengeWords.find((word) => word.id === id)
  if (!step) throw new Error(`Unknown inquiry step: ${id}`)
  return step
})

export { challengeWords, shuffle }
export type { ChallengeWord } from '../river/challengeRounds'
