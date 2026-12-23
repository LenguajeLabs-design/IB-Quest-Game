import { useEffect, useState } from 'react'
import { MusicButton } from '../../lib/MusicButton'
import { games } from '../games/gameList'
import { loadStars, starTotal } from '../games/gameStars'
import { levels } from '../games/Game'
import { HomeText, LanguagePicker } from '../river/parts'
import river from '../river/River.module.css'
import { costumes, earnedCostumes } from './costumes'
import styles from './Costumes.module.css'
import { WearButton } from './NewCostumes'
import { PandaPicture } from './PandaPicture'
import { markSeen, useCostume } from './useCostume'

const allStars = games.length * levels.length * 3

export function Wardrobe() {
  const [earned] = useState(earnedCostumes)
  const [stars] = useState(() => starTotal(loadStars()))
  const wearing = useCostume()
  useEffect(() => markSeen(earned), [earned])

  return (
    <main className={styles.page} id="main-content">
      <div className={styles.inner}>
        <div className={river.toolbar}>
          <LanguagePicker />
          <MusicButton className={river.speakButton} />
        </div>
        <header className={styles.header}>
          <PandaPicture costume={wearing} />
          <div>
            <h1>
              Panda’s costumes
              <HomeText text="Panda’s costumes" />
            </h1>
            <p>
              Play to earn costumes. Panda wears them everywhere!
              <HomeText text="Play to earn costumes. Panda wears them everywhere!" />
            </p>
            <p className={styles.total}>
              <span
                aria-label={`${stars} of ${allStars} game stars`}
                role="img"
              >
                ★ {stars} / {allStars}
              </span>
            </p>
          </div>
        </header>
        <ul className={styles.costumes}>
          {costumes.map(({ how, id, name }) => {
            const mine = earned.includes(id)
            return (
              <li className={mine ? '' : styles.locked} key={id}>
                <PandaPicture costume={id} secret={!mine} />
                <strong>
                  {name}
                  <HomeText text={name} />
                </strong>
                {mine ? (
                  <WearButton id={id} />
                ) : (
                  <span>
                    <span aria-hidden="true">🔒 </span>
                    {how}
                    <HomeText text={how} />
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </main>
  )
}
