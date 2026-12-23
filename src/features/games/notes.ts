import { riverContent } from '../../content/river'
import type { RiverContent } from '../../content/schemas/river'
import { challengeWords, shuffle } from '../river/challengeRounds'

/** The lines of inquiry for a topic, and every note that belongs to one. */
export function getNotes(river: RiverContent) {
  const sorting = river.stops.find(({ id }) => id === 'sorting-out')
  if (!sorting) throw new Error('The games need the Sorting out stop.')
  return {
    lines: sorting.sort.buckets,
    notes: [...sorting.sort.cards, ...river.gameNotes],
  }
}

export type Line = ReturnType<typeof getNotes>['lines'][number]
export type Note = ReturnType<typeof getNotes>['notes'][number]

export const cycle = riverContent.cycle.map(({ id }) => {
  const step = challengeWords.find((word) => word.id === id)
  if (!step) throw new Error(`Unknown inquiry step: ${id}`)
  return step
})

export { challengeWords, shuffle }
export type { ChallengeWord } from '../river/challengeRounds'
