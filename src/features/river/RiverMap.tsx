import { Link } from 'react-router-dom'
import { useCharacter } from '../characters/useCharacter'
import { DisplayBoard, HomeText, Page, HeroHeader } from './parts'
import { getNextStop, useRiverProgress } from './progress'
import styles from './River.module.css'
import { TopicPicker } from './TopicPicker'
import { useRiver } from './useRiver'
import { Photo } from './Photo'

export function RiverMap() {
  const river = useRiver()
  const { tell } = useCharacter()
  const { progress } = useRiverProgress()
  const nextStop = getNextStop(progress)
  const allDone = progress.completed.length === river.stops.length
  const challengeDone = progress.challengeBest !== null
  const greeting = allDone
    ? challengeDone
      ? 'You did it! I am ready to talk about my inquiry.'
      : 'You finished the stops! Now try the big challenge.'
    : 'Help me get ready for my PYPx! I need to learn what my teacher’s words mean.'

  return (
    <Page wide>
      <HeroHeader happy={allDone} text={greeting} title="Inquiry River" />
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

      <Link className={styles.challengeCard} to="/games">
        <span className={styles.challengeIcon} aria-hidden="true">
          🎮
        </span>
        <div>
          <strong>
            {tell('Panda’s Arcade')}
            <HomeText text="Panda’s Arcade" />
          </strong>
          <span>
            Games to help you remember
            <HomeText text="Games to help you remember" />
          </span>
        </div>
        <em>
          Play
          <HomeText text="Play" />
        </em>
      </Link>

      <DisplayBoard completed={progress.completed} />
    </Page>
  )
}
