import { useState } from 'react'
import { Link } from 'react-router-dom'
import { resetCostumes } from '../costumes/useCostume'
import { GameList } from '../games/GameList'
import { clearStars, loadStars } from '../games/gameStars'
import { MusicButton } from '../../lib/MusicButton'
import {
  DisplayBoard,
  HomeText,
  LanguagePicker,
  Panda,
  SpeakButton,
} from './parts'
import { getNextStop, useRiverProgress } from './progress'
import styles from './River.module.css'
import { TopicPicker } from './TopicPicker'
import { useRiver } from './useRiver'
import { Photo } from './Photo'
import { joinHome } from './homeSentence'
import { useHomeLanguage } from './useHomeLanguage'

export function RiverMap() {
  const river = useRiver()
  const { progress, reset } = useRiverProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const { translate } = useHomeLanguage()
  const nextStop = getNextStop(progress)
  const allDone = progress.completed.length === river.stops.length
  const challengeDone = progress.challengeBest !== null
  const [stars, setStars] = useState(loadStars)
  const hasProgress =
    progress.completed.length > 0 ||
    challengeDone ||
    Object.keys(stars).length > 0
  const greeting = allDone
    ? challengeDone
      ? 'You did it! I am ready to talk about my inquiry.'
      : 'You finished the stops! Now try the big challenge.'
    : 'Help me get ready for my PYPx! I need to learn what my teacher’s words mean.'

  return (
    <main
      className={styles.riverPage}
      id="main-content"
      style={{
        backgroundImage: `linear-gradient(rgb(7 28 75 / 35%), rgb(7 28 75 / 70%)), url(${import.meta.env.BASE_URL}art/river.jpg)`,
      }}
    >
      <div className={styles.riverInner}>
        <div className={styles.toolbar}>
          <LanguagePicker />
          <MusicButton className={styles.speakButton} />
        </div>
        <header className={styles.riverHeader}>
          <Panda mood={allDone ? 'happy' : 'calm'} />
          <div className={styles.riverGreeting}>
            <h1>Inquiry River</h1>
            <p>
              {greeting}
              <HomeText text={greeting} />
            </p>
            <SpeakButton text={greeting} label="Hear Panda" />
          </div>
        </header>

        <TopicPicker />

        <ol className={styles.stopList}>
          {river.stops.map((stop) => {
            const done = progress.completed.includes(stop.id)
            const isNext = !allDone && stop.id === nextStop.id
            const action = done
              ? 'Play again'
              : (progress.steps[stop.id] ?? 0) > 0
                ? 'Keep going'
                : isNext
                  ? 'Start here'
                  : 'Play'
            return (
              <li key={stop.id}>
                <Link
                  className={`${styles.stopCard} ${isNext ? styles.stopNext : ''}`}
                  to={`/river/${stop.id}`}
                >
                  <Photo
                    className={styles.stopPhoto}
                    decorative
                    id={stop.photo}
                  />
                  <span className={styles.stopIcon} aria-hidden="true">
                    {done ? '⭐' : stop.icon}
                  </span>
                  <strong>
                    {stop.word}
                    {done ? <HomeText text={stop.word} /> : null}
                  </strong>
                  <span>
                    {done ? stop.meaning : stop.goal}
                    <HomeText text={done ? stop.meaning : stop.goal} />
                  </span>
                  <em>
                    {action}
                    <HomeText text={action} />
                  </em>
                </Link>
              </li>
            )
          })}
        </ol>

        <Link
          className={`${styles.challengeCard} ${allDone && !challengeDone ? styles.stopNext : ''}`}
          to="/river/challenge"
        >
          <span className={styles.challengeIcon} aria-hidden="true">
            👂
          </span>
          <div>
            <strong>
              What did my teacher mean?
              <HomeText text="What did my teacher mean?" />
            </strong>
            <span>
              All the words are mixed up. Listen, then choose what to do.
              <HomeText text="All the words are mixed up. Listen, then choose what to do." />
            </span>
          </div>
          <em>
            {challengeDone ? (
              <span
                aria-label={`Best score: ${progress.challengeBest} of ${river.challenge.length}`}
                role="img"
              >
                ★ {progress.challengeBest} / {river.challenge.length}
              </span>
            ) : (
              <>
                {allDone ? 'Play' : 'Best after the three stops'}
                <HomeText
                  text={allDone ? 'Play' : 'Best after the three stops'}
                />
              </>
            )}
          </em>
        </Link>

        <GameList stars={stars} />

        <DisplayBoard completed={progress.completed} />

        <section className={styles.laterStops} aria-labelledby="later-title">
          <h2 id="later-title">
            More words you will hear
            <HomeText text="More words you will hear" />
          </h2>
          <ul>
            {river.laterStops.map((stop) => (
              <li key={stop.id}>
                <strong>
                  {stop.word}
                  <HomeText text={stop.word} />
                </strong>
                <span>
                  {stop.meaning}
                  <HomeText text={stop.meaning} />
                </span>
                <SpeakButton
                  label={`Hear ${stop.word}`}
                  text={`${stop.word}. ${stop.meaning}`}
                  home={joinHome(
                    translate(stop.word),
                    translate(stop.meaning),
                    '. ',
                  )}
                />
              </li>
            ))}
          </ul>
        </section>

        {hasProgress ? (
          <div className={styles.resetRow}>
            {confirmReset ? (
              <>
                <span>
                  Clear all of Panda’s work?
                  <HomeText text="Clear all of Panda’s work?" />
                </span>
                <button
                  type="button"
                  onClick={() => {
                    reset()
                    clearStars()
                    resetCostumes()
                    setStars({})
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
              <button type="button" onClick={() => setConfirmReset(true)}>
                New player
                <HomeText text="New player" />
              </button>
            )}
          </div>
        ) : null}
        <Link className={styles.creditsLink} to="/river/photo-credits">
          Photo credits
        </Link>
      </div>
    </main>
  )
}
