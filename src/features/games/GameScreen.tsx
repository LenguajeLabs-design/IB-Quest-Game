import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../app/PlaceholderPage'
import { playEffect } from '../../lib/music'
import { MusicButton } from '../../lib/MusicButton'
import { speak, stopSpeaking } from '../../lib/speech'
import { joinHome } from '../river/homeSentence'
import {
  Feedback,
  HomeText,
  LanguagePicker,
  Panda,
  SpeakButton,
  StepHeading,
} from '../river/parts'
import river from '../river/River.module.css'
import { useHomeLanguage } from '../river/useHomeLanguage'
import type { Game } from './Game'
import { games } from './gameList'
import { Stars } from './GameList'
import styles from './Games.module.css'
import { saveStars } from './gameStars'
import { GameStage } from './GameStage'

const NORMAL_SPEED = 1
const SLOWER_SPEED = 0.65

type View = Pick<Game, 'done' | 'feedback' | 'finished' | 'prompt'>
const look = ({ done, feedback, finished, prompt }: Game): View => ({
  done,
  feedback,
  finished,
  prompt,
})

function Playing({
  game,
  info,
  onFinish,
  speed,
}: {
  game: Game
  info: (typeof games)[number]
  onFinish: () => void
  speed: number
}) {
  const [view, setView] = useState(() => look(game))
  const [paused, setPaused] = useState(false)
  const { translate } = useHomeLanguage()
  const { feedback, prompt } = view
  const topRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Small screens need all of their height for the game.
    topRef.current?.parentElement?.scrollIntoView?.({ block: 'start' })
  }, [])

  useEffect(() => {
    speak(prompt.text)
  }, [prompt])

  useEffect(() => {
    const pause = () => {
      if (document.hidden) setPaused(true)
    }
    document.addEventListener('visibilitychange', pause)
    return () => {
      document.removeEventListener('visibilitychange', pause)
      stopSpeaking()
    }
  }, [])

  function onStep() {
    game.takeEffects().forEach(playEffect)
    if (
      game.prompt !== view.prompt ||
      game.feedback !== view.feedback ||
      game.done !== view.done
    )
      setView(look(game))
    if (game.finished) onFinish()
  }

  const word = feedback?.word
  const wordHome = word && translate(word)
  const textHome = feedback ? translate(feedback.text) : undefined

  return (
    <>
      <h1 className="sr-only" ref={topRef}>
        {info.name}
      </h1>
      <div className={styles.prompt}>
        <div className={styles.promptButtons}>
          <SpeakButton label="Hear it again" text={prompt.text} />
          <button
            aria-label={paused ? 'Keep going' : 'Pause'}
            className={river.speakButton}
            type="button"
            onClick={() => setPaused(!paused)}
          >
            <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
          </button>
        </div>
        <p>
          <small>
            {prompt.label}
            <HomeText text={prompt.label} />
          </small>
          {prompt.text}
          <HomeText text={prompt.text} />
        </p>
      </div>
      <div
        aria-label="How far you are"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={Math.round(view.done * 100)}
        className={styles.track}
        role="progressbar"
      >
        <span style={{ width: `${view.done * 100}%` }} />
      </div>
      <div className={styles.stageFrame}>
        <GameStage
          game={game}
          home={translate}
          label={`${info.name}. ${info.goal} ${info.how}`}
          paused={paused}
          speed={speed}
          onStep={onStep}
        />
        {paused ? (
          <button
            className={styles.pausedCover}
            type="button"
            onClick={() => setPaused(false)}
          >
            <span className={river.mainButton}>
              Keep going
              <HomeText text="Keep going" />
            </span>
          </button>
        ) : null}
      </div>
      <Feedback
        good={feedback?.good ?? true}
        text={
          feedback
            ? word
              ? `“${word}”: ${feedback.text}`
              : feedback.text
            : null
        }
        home={
          word
            ? joinHome(wordHome && `“${word}” = ${wordHome}`, textHome, '. ')
            : textHome
        }
      />
    </>
  )
}

function Finished({ game, onReplay }: { game: Game; onReplay: () => void }) {
  const message = game.toPractise.length
    ? 'Remember these:'
    : 'You got everything right!'
  const { translate } = useHomeLanguage()
  return (
    <div className={river.win}>
      <Panda mood="happy" />
      <StepHeading>You did it!</StepHeading>
      <p className={styles.bigStars}>
        <Stars count={game.stars} />
      </p>
      <p>
        {message}
        <HomeText text={message} />
      </p>
      {game.toPractise.length ? (
        <ul className={river.practiseList}>
          {game.toPractise.map(({ detail, title }) => (
            <li key={title}>
              <div>
                <strong>
                  {title}
                  <HomeText text={title} />
                </strong>
                {detail}
                <HomeText text={detail} />
              </div>
              <SpeakButton
                label={`Hear: ${title}`}
                text={`${title.replace(/\.$/, '')}. ${detail}`}
                home={joinHome(translate(title), translate(detail))}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <div className={river.winLinks}>
        <button className={river.mainButton} type="button" onClick={onReplay}>
          Play again
          <HomeText text="Play again" />
        </button>
        <Link className={river.quietButton} to="/river">
          Play another game
          <HomeText text="Play another game" />
        </Link>
      </div>
    </div>
  )
}

function GameRoom({ info }: { info: (typeof games)[number] }) {
  const [game, setGame] = useState<Game | null>(null)
  const [finished, setFinished] = useState(false)
  const [slower, setSlower] = useState(false)

  function start() {
    setGame(info.create())
    setFinished(false)
  }

  function finish() {
    if (!game || finished) return
    setFinished(true)
    playEffect('win')
    saveStars(info.id, game.stars)
  }

  const playing = game && !finished

  return (
    <main className={river.stopPage} id="main-content">
      <div className={river.topbar}>
        <Link to="/river" aria-label="Back to the river">
          <span aria-hidden="true">←</span> River
        </Link>
        <strong>{info.name}</strong>
        <div className={river.toolbar}>
          <LanguagePicker />
          <MusicButton className={river.speakButton} />
        </div>
      </div>
      <section
        className={`${river.playCard} ${playing ? styles.playingCard : ''}`}
      >
        {playing ? (
          <Playing
            game={game}
            info={info}
            speed={slower ? SLOWER_SPEED : NORMAL_SPEED}
            onFinish={finish}
          />
        ) : game ? (
          <Finished game={game} onReplay={start} />
        ) : (
          <div className={river.win}>
            <span aria-hidden="true" className={styles.introIcon}>
              {info.icon}
            </span>
            <StepHeading>{info.name}</StepHeading>
            <p className={river.winMeaning}>
              {info.goal}
              <HomeText text={info.goal} />
            </p>
            <div className={styles.how}>
              <span aria-hidden="true">👆</span>
              <p>
                {info.how}
                <HomeText text={info.how} />
              </p>
              <SpeakButton label="Hear how to play" text={info.how} />
            </div>
            <p className={styles.keys}>⌨️ {info.keys}</p>
            <div className={river.winLinks}>
              <button
                className={river.mainButton}
                type="button"
                onClick={start}
              >
                Start
                <HomeText text="Start" />
              </button>
              <button
                aria-pressed={slower}
                className={`${river.quietButton} ${slower ? styles.chosen : ''}`}
                type="button"
                onClick={() => setSlower(!slower)}
              >
                <span>
                  <span aria-hidden="true">{slower ? '✓ ' : '🐢 '}</span>
                  Slower
                </span>
                <HomeText text="Slower" />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export function GameScreen() {
  const { gameId } = useParams()
  const info = games.find(({ id }) => id === gameId)
  if (!info) return <PlaceholderPage title="Trail not found" />
  return <GameRoom info={info} key={info.id} />
}
