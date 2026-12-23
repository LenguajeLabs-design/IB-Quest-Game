import { riverContent } from '../../content/river'
import { places } from '../../content/places'
import { loadStars, starTotal } from '../games/gameStars'
import { loadProgress } from '../river/progress'

type Earned = {
  challengeBest: number
  /** Places where every trail has been finished. */
  placesDone: string[]
  oceanDone: boolean
  stars: number
  straysDone: boolean
}

type Costume = {
  id: string
  name: string
  /** What a player does to earn it. */
  how: string
  isEarned: (earned: Earned) => boolean
}

export const costumes = [
  {
    id: 'explorer',
    name: 'Explorer',
    how: 'Panda starts with this one.',
    isEarned: () => true,
  },
  {
    id: 'detective',
    name: 'Detective',
    how: 'Win 3 stars.',
    isEarned: ({ stars }) => stars >= 3,
  },
  {
    id: 'scientist',
    name: 'Scientist',
    how: 'Win 8 stars.',
    isEarned: ({ stars }) => stars >= 8,
  },
  {
    id: 'diver',
    name: 'Ocean Diver',
    how: 'Finish the three stops for The ocean.',
    isEarned: ({ oceanDone }) => oceanDone,
  },
  {
    id: 'vet',
    name: 'Animal Vet',
    how: 'Finish the three stops for Stray animals.',
    isEarned: ({ straysDone }) => straysDone,
  },
  {
    id: 'teacher',
    name: 'Teacher',
    how: 'Get every word right the first time in “What did my teacher mean?”',
    isEarned: ({ challengeBest }) =>
      challengeBest >= riverContent.challenge.length,
  },
  {
    id: 'guide',
    name: 'Mountain Guide',
    how: 'Finish both camps on Learner Profile Peaks.',
    isEarned: ({ placesDone }) => placesDone.includes('peaks'),
  },
  {
    id: 'inventor',
    name: 'Inventor',
    how: 'Light up the ATL Skills Lab.',
    isEarned: ({ placesDone }) => placesDone.includes('lab'),
  },
  {
    id: 'stargazer',
    name: 'Stargazer',
    how: 'Light all the stars on the Concept Compass.',
    isEarned: ({ placesDone }) => placesDone.includes('compass'),
  },
  {
    id: 'super',
    name: 'Super Panda',
    how: 'Win 16 stars.',
    isEarned: ({ stars }) => stars >= 16,
  },
  {
    id: 'star',
    name: 'PYPx Star',
    how: 'Win 28 stars.',
    isEarned: ({ stars }) => stars >= 28,
  },
] as const satisfies Costume[]

export type CostumeId = (typeof costumes)[number]['id']

/** Works out what has been earned from the saved stars and stops. */
export function earnedCostumes(): CostumeId[] {
  const { challengeBest, completed, strays } = loadProgress()
  const stops = riverContent.stops.length
  const stars = loadStars()
  const earned: Earned = {
    placesDone: places
      .filter(({ trails }) => trails.every(({ id }) => stars[id]))
      .map(({ id }) => id),
    challengeBest: challengeBest ?? 0,
    oceanDone: completed.length === stops,
    stars: starTotal(stars),
    straysDone: strays.completed.length === stops,
  }
  return costumes.filter(({ isEarned }) => isEarned(earned)).map(({ id }) => id)
}
