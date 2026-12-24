import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { PlaceholderPage } from '../../app/PlaceholderPage'
import { playEffect } from '../../lib/music'
import { speak, stopSpeaking } from '../../lib/speech'
import { joinHome } from '../river/homeSentence'
import {
  Feedback,
  HomeText,
  Page,
  SpeakButton,
  StepHeading,
  TopBar,
} from '../river/parts'
import { Photo } from '../river/Photo'
import river from '../river/River.module.css'
import { useHomeLanguage } from '../river/useHomeLanguage'
import { NewCostumes } from '../costumes/NewCostumes'
import { useCharacter } from '../characters/useCharacter'
import { useLook } from '../characters/useLook'
import { useRiver } from '../river/useRiver'
import { wordSets } from '../words/wordSets'
import { levels, type Game, type Level } from './Game'
import { games } from './gameList'
import { Stars } from './GameList'
import styles from './Games.module.css'
import { loadStars, saveStars, starKey } from './gameStars'
import { Diorama } from './Diorama'
import { WinScene } from './WinScene'
import { keepSprites } from './paper'
import type { World } from './scenery'
import { LockIcon } from '../river/icons'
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
  const hero = useLook()
  const { tell } = useCharacter()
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
        {tell(info.name)}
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
          look={hero}
          game={game}
          home={translate}
          label={tell(`${info.name}. ${info.goal} ${info.how}`)}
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

function Finished({
  game,
  onNext,
  onReplay,
  world,
}: {
  world: World
  game: Game
  /** Missing after the last level. */
  onNext: (() => void) | undefined
  onReplay: () => void
}) {
  const message = game.toPractise.length
    ? 'Remember these:'
    : 'You got everything right!'
  const { translate } = useHomeLanguage()
  return (
    <div className={river.win}>
      <WinScene stars={game.stars} world={world} />
      <StepHeading>You did it!</StepHeading>
      <NewCostumes />
      <p>
        {message}
        <HomeText text={message} />
      </p>
      {game.toPractise.length ? (
        <ul className={river.practiseList}>
          {game.toPractise.map(({ detail, photo, title }) => (
            <li key={title}>
              <Photo decorative id={photo} />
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
                home={joinHome(
                  translate(title),
                  translate(detail),
                  title.endsWith('.') ? ' ' : '. ',
                )}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <div className={river.winLinks}>
        {onNext ? (
          <button className={river.mainButton} type="button" onClick={onNext}>
            Next level
            <HomeText text="Next level" />
          </button>
        ) : null}
        <button
          className={onNext ? river.quietButton : river.mainButton}
          type="button"
          onClick={onReplay}
        >
          Play again
          <HomeText text="Play again" />
        </button>
        <Link className={river.quietButton} to="/games">
          Play another game
          <HomeText text="Play another game" />
        </Link>
      </div>
    </div>
  )
}

function GameRoom({ info }: { info: (typeof games)[number] }) {
  const { tell } = useCharacter()
  const name = tell(info.name)
  const [game, setGame] = useState<Game | null>(null)
  const [finished, setFinished] = useState(false)
  const [slower, setSlower] = useState(false)
  const [stars, setStars] = useState(loadStars)
  const content = useRiver()
  const hero = useLook()
  const world =
    info.world === 'reef' && content.topic.id !== 'ocean'
      ? 'rooftops'
      : info.world
  const [search, setSearch] = useSearchParams()
  const wordSet =
    wordSets.find(({ id }) => id === search.get('words'))?.id ?? 'river'
  const starsFor = (level: Level) => stars[starKey(info.id, level)] ?? 0
  const isOpen = (level: Level) =>
    level === 1 || starsFor(level) > 0 || starsFor((level - 1) as Level) > 0
  // Begin at the newest level that is open.
  const [level, setLevel] = useState<Level>(
    () => [...levels].reverse().find(isOpen) ?? 1,
  )
  const nextLevel = levels.find((option) => option === level + 1)

  function start(chosen = level) {
    keepSprites(world)
    setLevel(chosen)
    setGame(info.create(chosen, content, wordSet))
    setFinished(false)
  }

  function finish() {
    if (!game || finished) return
    setFinished(true)
    playEffect('win')
    saveStars(info.id, game.level, game.stars)
    setStars(loadStars())
  }

  const playing = game && !finished

  return (
    <Page candy>
      <TopBar
        back="/games"
        backLabel="Games"
        title={game ? `${name} · Level ${level}` : name}
      ></TopBar>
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
          <Finished
            game={game}
            world={world}
            onNext={nextLevel ? () => start(nextLevel) : undefined}
            onReplay={() => start()}
          />
        ) : (
          <div className={river.win}>
            <Diorama
              act={info.act}
              className={styles.introScene}
              look={hero}
              ground="#fffaf3"
              world={world}
            />
            <StepHeading>{name}</StepHeading>
            <p className={river.winMeaning}>
              {info.goal}
              <HomeText text={info.goal} />
            </p>
            <div className={styles.how}>
              <p>
                {tell(info.how)}
                <HomeText text={info.how} />
              </p>
              <SpeakButton label="Hear how to play" text={info.how} />
            </div>
            <p className={styles.keys}>Keyboard: {info.keys}</p>
            {info.hasWordSets ? (
              <div
                aria-label="Choose your words"
                className={styles.wordSets}
                role="group"
              >
                <strong>
                  Choose your words
                  <HomeText text="Choose your words" />
                </strong>
                {wordSets.map(({ id, wordsName }) => (
                  <button
                    aria-pressed={id === wordSet}
                    key={id}
                    type="button"
                    onClick={() => setSearch({ words: id }, { replace: true })}
                  >
                    <span>{wordsName}</span>
                    <HomeText text={wordsName} />
                  </button>
                ))}
              </div>
            ) : null}
            <div className={styles.levels}>
              {levels.map((option) => (
                <button
                  aria-pressed={option === level}
                  disabled={!isOpen(option)}
                  key={option}
                  type="button"
                  onClick={() => setLevel(option)}
                >
                  <strong>
                    <span aria-hidden="true">
                      {isOpen(option) ? null : <LockIcon />}
                    </span>
                    Level {option}
                  </strong>
                  <span>
                    {info.twists[option]}
                    <HomeText text={info.twists[option]} />
                  </span>
                  <Stars count={starsFor(option)} />
                </button>
              ))}
            </div>
            <div className={river.winLinks}>
              <button
                className={river.mainButton}
                type="button"
                onClick={() => start()}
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
                  <span aria-hidden="true">{slower ? '✓ ' : ''}</span>
                  Slower
                </span>
                <HomeText text="Slower" />
              </button>
            </div>
          </div>
        )}
      </section>
    </Page>
  )
}

export function GameScreen() {
  const { gameId } = useParams()
  const info = games.find(({ id }) => id === gameId)
  if (!info) return <PlaceholderPage />
  return <GameRoom info={info} key={info.id} />
}
