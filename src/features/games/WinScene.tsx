import { Confetti } from '../../lib/Confetti'
import { useCostume } from '../costumes/useCostume'
import { Diorama } from './Diorama'
import styles from './Games.module.css'
import type { World } from './scenery'

/** The end of every activity: Panda on a hilltop, under the stars he won. */
export function WinScene({
  stars,
  world,
}: {
  stars?: number | undefined
  world: World
}) {
  return (
    <>
      <Confetti />
      <Diorama
        act="win"
        className={styles.winScene}
        costume={useCostume()}
        ground="#fffaf3"
        label={stars === undefined ? undefined : `${stars} of 3 stars`}
        stars={stars}
        world={world}
      />
    </>
  )
}
