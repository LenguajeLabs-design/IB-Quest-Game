import { useEffect, useRef } from 'react'
import { homeLanguages } from '../../content/homeLanguages'
import type { RiverOption } from '../../content/schemas/river'
import { speak } from '../../lib/speech'
import { PandaPicture } from '../costumes/PandaPicture'
import { useCostume } from '../costumes/useCostume'
import { joinHome } from './homeSentence'
import styles from './River.module.css'
import { useRiver } from './useRiver'
import { setHomeLanguage, useHomeLanguage } from './useHomeLanguage'

/** The home-language line under some English. Renders nothing when it is off. */
export function HomeText({
  home,
  text,
}: {
  home?: string | undefined
  text: string
}) {
  const { language, translate } = useHomeLanguage()
  const line = home ?? translate(text)
  if (!language || !line) return null
  return (
    <span className={styles.homeText} lang={language.id}>
      {line}
    </span>
  )
}

export function SpeakButton({
  home,
  label,
  text,
}: {
  home?: string | undefined
  label: string
  text: string
}) {
  const { language, translate } = useHomeLanguage()
  const line = home ?? translate(text)
  return (
    <span className={styles.speakGroup}>
      <button
        aria-label={label}
        className={styles.speakButton}
        type="button"
        onClick={() => speak(text)}
      >
        <span aria-hidden="true">🔊</span>
      </button>
      {language && line ? (
        <button
          aria-label={`${label} (${language.name})`}
          className={`${styles.speakButton} ${styles.speakHome}`}
          type="button"
          onClick={() => speak(line, language.voice)}
        >
          <span aria-hidden="true">{language.short}</span>
        </button>
      ) : null}
    </span>
  )
}

export function LanguagePicker() {
  const { language } = useHomeLanguage()
  return (
    <label className={styles.languagePicker}>
      <span aria-hidden="true">🌐</span>
      <select
        aria-label="Home language"
        value={language?.id ?? ''}
        onChange={(event) => setHomeLanguage(event.target.value)}
      >
        <option value="">English only</option>
        {homeLanguages.map(({ id, name }) => (
          <option key={id} lang={id} value={id}>
            English + {name}
          </option>
        ))}
      </select>
    </label>
  )
}

export function Panda({ mood }: { mood: 'calm' | 'happy' | 'thinking' }) {
  const costume = useCostume()
  return (
    <span
      className={`${styles.panda} ${styles[mood] ?? ''}`}
      aria-hidden="true"
    >
      {costume === 'explorer' ? (
        <img alt="" src={`${import.meta.env.BASE_URL}art/panda.jpg`} />
      ) : (
        <PandaPicture costume={costume} />
      )}
    </span>
  )
}

export function DisplayBoard({ completed }: { completed: string[] }) {
  const { stops } = useRiver()
  return (
    <section className={styles.board} aria-labelledby="board-title">
      <h2 id="board-title">
        Panda’s PYPx display
        <HomeText text="Panda’s PYPx display" />
      </h2>
      <ul>
        {stops.map((stop) => {
          const done = completed.includes(stop.id)
          return (
            <li
              className={done ? styles.pinned : styles.unpinned}
              key={stop.id}
            >
              <span aria-hidden="true">{done ? stop.icon : '?'}</span>
              <div>
                {done ? stop.display.title : `Finish “${stop.word}”`}
                {done ? <HomeText text={stop.display.title} /> : null}
              </div>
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
  const { centralIdea } = useRiver()
  return (
    <div className={styles.streams}>
      <p>
        {centralIdea}
        <HomeText text={centralIdea} />
      </p>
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

export function StepHeading({
  children,
  homeOf = children,
}: {
  children: string
  homeOf?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <h1 className={styles.stepHeading} ref={ref} tabIndex={-1}>
      {children}
      <HomeText text={homeOf} />
    </h1>
  )
}

export function Feedback({
  good,
  home,
  text,
}: {
  good: boolean
  home?: string | undefined
  text: string | null
}) {
  const { translate } = useHomeLanguage()
  const homeLine = home ?? (text ? translate(text) : undefined)

  return (
    <div className={styles.feedbackRow} aria-live="polite">
      {text ? (
        <p className={good ? styles.feedbackGood : styles.feedbackTry}>
          <strong>{good ? 'Yes!' : 'Try again.'}</strong>{' '}
          {text.replace(/^Yes!\s*/, '')}
          {homeLine ? (
            <HomeText
              text={text}
              home={
                good
                  ? homeLine
                  : (joinHome(translate('Try again.'), homeLine) ?? homeLine)
              }
            />
          ) : null}
        </p>
      ) : null}
    </div>
  )
}

export function OptionButton({
  onPick,
  option,
  picked,
}: {
  onPick: () => void
  option: RiverOption
  picked: boolean
}) {
  const state = picked ? (option.correct ? styles.right : styles.wrong) : ''
  return (
    <div className={styles.optionRow}>
      <button
        aria-pressed={picked}
        className={`${styles.option} ${state}`}
        type="button"
        onClick={onPick}
      >
        {option.text}
        <HomeText text={option.text} />
      </button>
      <SpeakButton label={`Hear: ${option.text}`} text={option.text} />
    </div>
  )
}
