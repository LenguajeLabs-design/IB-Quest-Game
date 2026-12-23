import { useState } from 'react'
import { Link } from 'react-router-dom'
import { riverContent } from '../../content/river'
import { DisplayBoard, Panda, SpeakButton } from './parts'
import { getNextStop, useRiverProgress } from './progress'
import styles from './River.module.css'

export function RiverMap() {
  const { progress, reset } = useRiverProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const nextStop = getNextStop(progress)
  const allDone = progress.completed.length === riverContent.stops.length
  const greeting = allDone
    ? 'You did it! I am ready to talk about my inquiry.'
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
        <header className={styles.riverHeader}>
          <Panda mood={allDone ? 'happy' : 'calm'} />
          <div className={styles.riverGreeting}>
            <h1>Inquiry River</h1>
            <p>{greeting}</p>
            <SpeakButton text={greeting} label="Hear Panda" />
          </div>
        </header>

        <ol className={styles.stopList}>
          {riverContent.stops.map((stop) => {
            const done = progress.completed.includes(stop.id)
            const isNext = !allDone && stop.id === nextStop.id
            const started = (progress.steps[stop.id] ?? 0) > 0
            return (
              <li key={stop.id}>
                <Link
                  className={`${styles.stopCard} ${isNext ? styles.stopNext : ''}`}
                  to={`/river/${stop.id}`}
                >
                  <span className={styles.stopIcon} aria-hidden="true">
                    {done ? '⭐' : stop.icon}
                  </span>
                  <strong>{stop.word}</strong>
                  <span>{done ? stop.meaning : stop.goal}</span>
                  <em>
                    {done
                      ? 'Play again'
                      : started
                        ? 'Keep going'
                        : isNext
                          ? 'Start here'
                          : 'Play'}
                  </em>
                </Link>
              </li>
            )
          })}
        </ol>

        <DisplayBoard completed={progress.completed} />

        <section className={styles.laterStops} aria-labelledby="later-title">
          <h2 id="later-title">More words you will hear</h2>
          <ul>
            {riverContent.laterStops.map((stop) => (
              <li key={stop.id}>
                <strong>{stop.word}</strong>
                <span>{stop.meaning}</span>
                <SpeakButton
                  label={`Hear ${stop.word}`}
                  text={`${stop.word}. ${stop.meaning}`}
                />
              </li>
            ))}
          </ul>
        </section>

        {progress.completed.length > 0 ? (
          <div className={styles.resetRow}>
            {confirmReset ? (
              <>
                <span>Clear all of Panda’s work?</span>
                <button
                  type="button"
                  onClick={() => {
                    reset()
                    setConfirmReset(false)
                  }}
                >
                  Yes, start again
                </button>
                <button type="button" onClick={() => setConfirmReset(false)}>
                  No, keep it
                </button>
              </>
            ) : (
              <button type="button" onClick={() => setConfirmReset(true)}>
                New player
              </button>
            )}
          </div>
        ) : null}
      </div>
    </main>
  )
}
