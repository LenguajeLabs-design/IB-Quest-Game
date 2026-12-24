import { useEffect, useState } from 'react'
import { allStars } from '../games/allStars'
import { loadStars, starTotal } from '../games/gameStars'
import { HomeText, Page, HeroHeader } from '../river/parts'
import { costumes, earnedCostumes } from './costumes'
import styles from './Costumes.module.css'
import { WearButton } from './NewCostumes'
import { CharacterPicker } from '../characters/CharacterPicker'
import { HeroPicture } from '../characters/HeroPicture'
import { useCharacter } from '../characters/useCharacter'
import { markSeen } from './useCostume'

export function Wardrobe() {
  const { tell } = useCharacter()
  const [earned] = useState(earnedCostumes)
  const [stars] = useState(() => starTotal(loadStars()))
  useEffect(() => markSeen(earned), [earned])

  return (
    <Page wide>
      <HeroHeader
        text="Play to earn costumes. Panda wears them everywhere!"
        title="Panda’s costumes"
      >
        <p className={styles.total}>
          <span aria-label={`${stars} of ${allStars} stars`} role="img">
            ★ {stars} / {allStars}
          </span>
        </p>
      </HeroHeader>
      <CharacterPicker />
      <ul className={styles.costumes}>
        {costumes.map(({ how, id, name }) => {
          const mine = earned.includes(id)
          return (
            <li className={mine ? '' : styles.locked} key={id}>
              <HeroPicture costume={id} secret={!mine} />
              <strong>
                {tell(name)}
                <HomeText text={name} />
              </strong>
              {mine ? (
                <WearButton id={id} />
              ) : (
                <span>
                  <span aria-hidden="true">🔒 </span>
                  {tell(how)}
                  <HomeText text={how} />
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </Page>
  )
}
