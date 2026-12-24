import { useState } from 'react'
import { Link } from 'react-router-dom'
import { costumes, earnedCostumes } from '../costumes/costumes'
import { resetCostumes } from '../costumes/useCostume'
import { setCharacter, useCharacter } from '../characters/useCharacter'
import { allStars } from '../games/allStars'
import { clearStars, loadStars, starTotal } from '../games/gameStars'
import { HomeText, Page, HeroHeader } from '../river/parts'
import { useRiverProgress } from '../river/progress'
import river from '../river/River.module.css'
import { setTopic } from '../river/useRiver'
import { collectedWords, wordTotal } from '../words/wordSets'
import { getAdventures } from './adventures'
import styles from './Journey.module.css'

const look = () => ({
  adventures: getAdventures(),
  costumeCount: earnedCostumes().length,
  stars: starTotal(loadStars()),
  wordCount: collectedWords().size,
})

/** The explorer's passport: one stamp for each finished adventure. */
export function Journey() {
  const { reset } = useRiverProgress()
  const { tell } = useCharacter()
  const [{ adventures, costumeCount, stars, wordCount }, setView] =
    useState(look)
  const [confirmReset, setConfirmReset] = useState(false)
  const stamps = adventures.filter(({ done }) => done).length
  const allDone = stamps === adventures.length
  const text = allDone
    ? 'You have every stamp! You are ready for the PYPx.'
    : 'Fill your explorer’s passport with stamps.'
  const totals = [
    { icon: '🏅', name: 'Stamps', value: stamps, of: adventures.length },
    { icon: '⭐', name: 'Stars', value: stars, of: allStars },
    { icon: '💬', name: 'Words', value: wordCount, of: wordTotal },
    { icon: '👒', name: 'Costumes', value: costumeCount, of: costumes.length },
  ]

  return (
    <Page wide>
      <HeroHeader happy={allDone} text={text} title="My Journey" />
      <ul className={styles.totals}>
        {totals.map(({ icon, name, of, value }) => (
          <li key={name}>
            <span aria-hidden="true">{icon}</span>
            <div>
              <strong>
                {value} <small>/ {of}</small>
              </strong>
              {name}
              <HomeText text={name} />
            </div>
          </li>
        ))}
      </ul>
      <section className={styles.passport} aria-labelledby="stamps-title">
        <h2 id="stamps-title">
          Stamps
          <HomeText text="Stamps" />
        </h2>
        <ul>
          {adventures.map(({ done, icon, id, name, path, topic, where }) => (
            <li key={id}>
              <Link
                className={done ? styles.stamped : ''}
                to={path}
                onClick={() => topic && setTopic(topic)}
              >
                <span aria-hidden="true">{icon}</span>
                <strong>
                  {name}
                  <HomeText text={name} />
                </strong>
                <small>{where}</small>
                <span className="sr-only">{done ? 'Stamped' : 'Not yet'}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className={river.resetRow}>
        {confirmReset ? (
          <>
            <span>
              {tell('Clear all of Panda’s work?')}
              <HomeText text="Clear all of Panda’s work?" />
            </span>
            <button
              type="button"
              onClick={() => {
                reset()
                clearStars()
                resetCostumes()
                setCharacter('panda')
                setView(look())
                setConfirmReset(false)
              }}
            >
              Yes, start again
              <HomeText text="Yes, start again" />
            </button>
            <button type="button" onClick={() => setConfirmReset(false)}>
              No, keep it
              <HomeText text="No, keep it" />
            </button>
          </>
        ) : (
          <>
            <Link to="/river/photo-credits">Photo credits</Link>
            {stamps + stars > 0 ? (
              <button type="button" onClick={() => setConfirmReset(true)}>
                New player
                <HomeText text="New player" />
              </button>
            ) : null}
          </>
        )}
      </div>
    </Page>
  )
}
