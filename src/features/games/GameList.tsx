import { Link } from 'react-router-dom'
import { HomeText } from '../river/parts'
import { PandaPicture } from '../costumes/PandaPicture'
import { newCostumes, useCostume } from '../costumes/useCostume'
import { StarIcon } from '../river/icons'
import { Diorama } from './Diorama'
import type { World } from './scenery'
import { levels } from './Game'
import { gameTotal } from './gameStars'
import { games } from './gameList'
import styles from './Games.module.css'

const grounds: Record<World, string> = {
  lanterns: '#5a35a8',
  reef: '#4a3db3',
  river: '#14705c',
  rooftops: '#6a45ae',
  sky: '#7a47bd',
}

export function GameList({ stars }: { stars: Record<string, number> }) {
  const costume = useCostume()
  const hasNew = newCostumes().length > 0
  return (
    <section className={styles.games} aria-labelledby="games-title">
      <h2 className="sr-only" id="games-title">
        Games to help you remember
      </h2>
      <ul>
        {games.map(({ act, goal, id, name, world }) => (
          <li key={id}>
            <Link style={{ background: grounds[world] }} to={`/games/${id}`}>
              <Diorama
                act={act}
                className={styles.poster}
                costume={costume}
                ground={grounds[world]}
                still
                world={world}
              />
              <strong>
                {name}
                <HomeText text={name} />
              </strong>
              <span>
                {goal}
                <HomeText text={goal} />
              </span>
              <span className={styles.gameTotal}>
                <span
                  aria-label={`${gameTotal(stars, id)} of ${levels.length * 3} stars`}
                  role="img"
                >
                  <StarIcon /> {gameTotal(stars, id)} / {levels.length * 3}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={styles.costumeLink} to="/costumes">
        <PandaPicture costume={costume} />
        <span>
          <strong>
            Panda’s costumes
            <HomeText text="Panda’s costumes" />
          </strong>
          Play to earn costumes. Panda wears them everywhere!
          <HomeText text="Play to earn costumes. Panda wears them everywhere!" />
        </span>
        {hasNew ? (
          <em>
            New costume!
            <HomeText text="New costume!" />
          </em>
        ) : null}
      </Link>
    </section>
  )
}

export function Stars({ count }: { count: number }) {
  return (
    <span
      aria-label={`${count} of 3 stars`}
      className={styles.gameStars}
      role="img"
    >
      {[1, 2, 3].map((place) => (
        <span className={place > count ? styles.noStar : ''} key={place}>
          <StarIcon />
        </span>
      ))}
    </span>
  )
}
