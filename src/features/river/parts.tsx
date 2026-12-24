import { SpeakerIcon } from '../river/icons'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { homeLanguages } from '../../content/homeLanguages'
import type { RiverOption } from '../../content/schemas/river'
import { MusicButton } from '../../lib/MusicButton'
import { speak } from '../../lib/speech'
import { HeroPicture } from '../characters/HeroPicture'
import { useCharacter } from '../characters/useCharacter'
import { useCostume } from '../costumes/useCostume'
import type { PhotoId } from '../../content/data/photos'
import { Photo } from './Photo'
import { joinHome } from './homeSentence'
import { artUrl, type Art } from './artUrl'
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
  const { tell } = useCharacter()
  const line = home ?? translate(text)
  return (
    <span className={styles.speakGroup}>
      <button
        aria-label={label}
        className={styles.speakButton}
        type="button"
        onClick={() => speak(tell(text))}
      >
        <SpeakerIcon />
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

/** The same background, top bar and card shape for every part of the game. */
export function Page({
  art = 'river',
  candy = false,
  children,
  wide = false,
}: {
  art?: Art
  /** A lavender and pink sky, for the games. */
  candy?: boolean
  children: ReactNode
  /** Pages with the bottom menu are wide. Pages for playing are not. */
  wide?: boolean
}) {
  return (
    <main
      className={wide ? styles.riverPage : styles.stopPage}
      id="main-content"
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className={`${styles.backdrop} ${candy ? styles.candy : ''}`}
        style={{
          backgroundImage: candy
            ? undefined
            : `linear-gradient(rgb(8 38 92 / 62%), rgb(7 28 75 / 86%)), url(${artUrl(art)})`,
        }}
      />
      {wide ? <div className={styles.riverInner}>{children}</div> : children}
    </main>
  )
}

export function Toolbar() {
  return (
    <div className={styles.toolbar}>
      <LanguagePicker />
      <MusicButton className={styles.speakButton} />
    </div>
  )
}

export function TopBar({
  back,
  backLabel,
  children,
  title,
}: {
  back: string
  backLabel: string
  children?: ReactNode
  title: string
}) {
  return (
    <div className={styles.topbar}>
      <Link to={back} aria-label={`Back to ${backLabel}`}>
        <span aria-hidden="true">←</span> {backLabel}
      </Link>
      <strong>{title}</strong>
      <Toolbar />
      {children}
    </div>
  )
}

/** The character says hello at the top of each page that has the bottom menu. */
export function HeroHeader({
  children,
  happy = false,
  text,
  title,
}: {
  children?: ReactNode
  happy?: boolean
  text: string
  title: string
}) {
  const { tell } = useCharacter()
  return (
    <>
      <Toolbar />
      <header className={styles.riverHeader}>
        <Hero mood={happy ? 'happy' : 'calm'} />
        <div className={styles.riverGreeting}>
          <h1>
            {tell(title)}
            <HomeText text={title} />
          </h1>
          <p>
            {tell(text)}
            <HomeText text={text} />
          </p>
          {children}
          <SpeakButton text={text} label={tell('Hear Panda')} />
        </div>
      </header>
    </>
  )
}

export function Hero({ mood }: { mood: 'calm' | 'happy' | 'thinking' }) {
  const costume = useCostume()
  return (
    <span
      className={`${styles.panda} ${styles[mood] ?? ''}`}
      aria-hidden="true"
    >
      <HeroPicture alive costume={costume} />
    </span>
  )
}

export function DisplayBoard({ completed }: { completed: string[] }) {
  const { stops } = useRiver()
  const { tell } = useCharacter()
  return (
    <section className={styles.board} aria-labelledby="board-title">
      <h2 id="board-title">
        {tell('Panda’s PYPx display')}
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
  small = false,
}: {
  children: string
  homeOf?: string
  /** For steps where a question below matters more than the title. */
  small?: boolean
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <h1
      className={`${styles.stepHeading} ${small ? (styles.smallHeading ?? '') : ''}`}
      ref={ref}
      tabIndex={-1}
    >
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
  photo,
  picked,
}: {
  onPick: () => void
  option: RiverOption
  photo?: PhotoId | undefined
  picked: boolean
}) {
  const state = picked ? (option.correct ? styles.right : styles.wrong) : ''
  return (
    <div className={styles.optionRow}>
      <button
        aria-pressed={picked}
        className={`${styles.option} ${photo ? styles.photoOption : ''} ${state}`}
        type="button"
        onClick={onPick}
      >
        {photo ? <Photo decorative id={photo} /> : null}
        <span>
          {option.text}
          <HomeText text={option.text} />
        </span>
      </button>
      <SpeakButton label={`Hear: ${option.text}`} text={option.text} />
    </div>
  )
}
