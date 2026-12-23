import { Link } from 'react-router-dom'
import { HomeText } from '../river/parts'
import { PandaPicture } from '../costumes/PandaPicture'
import { newCostumes, useCostume } from '../costumes/useCostume'
import { levels } from './Game'
import { gameTotal } from './gameStars'
import { games } from './gameList'
import styles from './Games.module.css'

export function GameList({ stars }: { stars: Record<string, number> }) {
  const costume = useCostume()
  const hasNew = newCostumes().length > 0
  return (
    <section className={styles.games} aria-labelledby="games-title">
      <h2 id="games-title">
        Games to help you remember
        <HomeText text="Games to help you remember" />
      </h2>
      <ul>
        {games.map(({ goal, icon, id, name }) => (
          <li key={id}>
            <Link to={`/river/games/${id}`}>
              <span aria-hidden="true" className={styles.gameIcon}>
                {icon}
              </span>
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
                  ★ {gameTotal(stars, id)} / {levels.length * 3}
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
      {'★'.repeat(count)}
      {'☆'.repeat(3 - count)}
    </span>
  )
}
