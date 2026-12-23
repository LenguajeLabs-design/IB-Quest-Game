import { Link } from 'react-router-dom'
import { HomeText } from '../river/parts'
import { games } from './gameList'
import styles from './Games.module.css'

export function GameList({ stars }: { stars: Record<string, number> }) {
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
              <Stars count={stars[id] ?? 0} />
            </Link>
          </li>
        ))}
      </ul>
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
