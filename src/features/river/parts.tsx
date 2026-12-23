import { riverContent } from '../../content/river'
import { speak } from '../../lib/speech'
import styles from './River.module.css'

export function SpeakButton({ label, text }: { label: string; text: string }) {
  return (
    <button
      aria-label={label}
      className={styles.speakButton}
      type="button"
      onClick={() => speak(text)}
    >
      <span aria-hidden="true">🔊</span>
    </button>
  )
}

export function Panda({ mood }: { mood: 'calm' | 'happy' | 'thinking' }) {
  return (
    <span
      className={`${styles.panda} ${styles[mood] ?? ''}`}
      aria-hidden="true"
    >
      <img alt="" src={`${import.meta.env.BASE_URL}art/panda.jpg`} />
    </span>
  )
}

export function DisplayBoard({ completed }: { completed: string[] }) {
  return (
    <section className={styles.board} aria-labelledby="board-title">
      <h2 id="board-title">Panda’s PYPx display</h2>
      <ul>
        {riverContent.stops.map((stop) => {
          const done = completed.includes(stop.id)
          return (
            <li
              className={done ? styles.pinned : styles.unpinned}
              key={stop.id}
            >
              <span aria-hidden="true">{done ? stop.icon : '?'}</span>
              {done ? stop.display.title : `Finish “${stop.word}”`}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const streams = [
  'M250 78 C230 105 110 95 80 150',
  'M250 78 C250 105 250 115 250 150',
  'M250 78 C270 105 390 95 420 150',
]

export function StreamPicture({ found }: { found: number }) {
  return (
    <div className={styles.streams}>
      <p>{riverContent.centralIdea}</p>
      <svg viewBox="0 0 500 160" aria-hidden="true">
        <path className={styles.mainRiver} d="M250 0 V80" />
        {streams.map((path, index) => (
          <path
            className={index < found ? styles.streamFull : styles.streamDry}
            d={path}
            key={path}
          />
        ))}
      </svg>
      <span className="sr-only">{found} of 3 streams found</span>
    </div>
  )
}
