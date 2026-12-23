import { places } from '../../content/places'
import { levels } from './Game'
import { games } from './gameList'

const trailCount = places.flatMap(({ trails }) => trails).length
const storyCount = 1

/** Three for each game level, each trail and the story. */
export const allStars =
  (games.length * levels.length + trailCount + storyCount) * 3
