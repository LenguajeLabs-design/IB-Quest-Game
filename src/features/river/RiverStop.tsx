import { SpeakerIcon } from '../river/icons'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { RiverOption, RiverStopContent } from '../../content/schemas/river'
import { playEffect } from '../../lib/music'
import { speak, stopSpeaking } from '../../lib/speech'
import { useCharacter } from '../characters/useCharacter'
import { WinScene } from '../games/WinScene'
import { NewCostumes } from '../costumes/NewCostumes'
import {
  DisplayBoard,
  Feedback,
  HomeText,
  OptionButton,
  Page,
  Hero,
  SpeakButton,
  StepHeading,
  TopBar,
  StreamPicture,
} from './parts'
import { Photo } from './Photo'
import { homeSentence, joinHome } from './homeSentence'
import { getNextStop, useRiverProgress } from './progress'
import styles from './River.module.css'
import { sayAnswer } from './sayAnswer'
import { splitPrompt } from './splitPrompt'
import { useRiver } from './useRiver'
import { useHomeLanguage } from './useHomeLanguage'

type StepProps = { onNext: () => void; stop: RiverStopContent }

const stepNames = ['Hear it', 'Do it', 'Say it', 'Win it'] as const

function HearStep({ onNext, stop }: StepProps) {
  const [picked, setPicked] = useState<RiverOption | null>(null)
  const { hear } = stop
  const { tell } = useCharacter()
  const solved = picked?.correct ?? false

  return (
    <>
      <StepHeading>{hear.question}</StepHeading>
      <div className={styles.scene}>
        <div className={styles.scenePicture}>
          <Photo id={stop.photo} />
          <Hero mood={picked ? (solved ? 'happy' : 'thinking') : 'calm'} />
        </div>
        <div>
          <p className={styles.sceneText}>
            {hear.scene}{' '}
            <SpeakButton label="Hear the story" text={hear.scene} />
            <HomeText text={hear.scene} />
          </p>
          <button
            className={styles.teacherBubble}
            type="button"
            onClick={() => speak(hear.teacherSays)}
          >
            <small>
              Your teacher says
              <HomeText text="Your teacher says" />
            </small>
            <span>
              “{hear.teacherSays}”
              <HomeText text={hear.teacherSays} />
            </span>
            <SpeakerIcon />
          </button>
        </div>
      </div>
      <div className={styles.options}>
        {hear.options.map((option) => (
          <OptionButton
            key={option.id}
            option={option}
            picked={picked?.id === option.id}
            onPick={() => {
              setPicked(option)
              playEffect(option.correct ? 'correct' : 'tryAgain')
            }}
          />
        ))}
      </div>
      <Feedback good={solved} text={picked?.feedback ?? null} />
      {solved ? (
        <button className={styles.mainButton} type="button" onClick={onNext}>
          {tell('Now help Panda do it')}
          <HomeText text="Now help Panda do it" />
        </button>
      ) : null}
    </>
  )
}

function SortStep({ onNext, stop }: StepProps) {
  const [placed, setPlaced] = useState(0)
  const [message, setMessage] = useState<{
    good: boolean
    home?: string | undefined
    text: string
  }>()
  const { translate } = useHomeLanguage()
  const { sort } = stop
  const card = sort.cards[placed]
  const placedCards = sort.cards.slice(0, placed)

  function choose(bucketId: string, label: string) {
    if (!card) return
    playEffect(card.bucketId === bucketId ? 'correct' : 'tryAgain')
    if (card.bucketId === bucketId) {
      // Name the card, because the next one is already on screen.
      setMessage({
        good: true,
        text: `“${card.text}” → ${label}`,
        home: joinHome(translate(card.text), translate(label), ' → '),
      })
      setPlaced((count) => count + 1)
    } else {
      setMessage({ good: false, text: card.hint })
    }
  }

  return (
    <>
      <StepHeading small>{sort.title}</StepHeading>
      <p className={`${styles.instruction} ${styles.ask}`}>
        {sort.instruction}{' '}
        <SpeakButton label="Hear what to do" text={sort.instruction} />
        <HomeText text={sort.instruction} />
      </p>
      {stop.id === 'lines-of-inquiry' ? (
        <StreamPicture
          found={
            placedCards.filter(({ bucketId }) => bucketId === 'fits').length
          }
        />
      ) : null}

      {card ? (
        <div className={styles.cardRow}>
          <Hero
            mood={message ? (message.good ? 'happy' : 'thinking') : 'calm'}
          />
          <div className={styles.noteCard} key={card.id}>
            <Photo id={card.photo} />
            <small>
              Card {placed + 1} of {sort.cards.length}
            </small>
            <p aria-live="polite">
              {card.text}
              <HomeText text={card.text} />
            </p>
            <SpeakButton label="Hear this card" text={card.text} />
          </div>
        </div>
      ) : null}

      <div className={styles.buckets}>
        {sort.buckets.map((bucket) => (
          <div className={styles.bucket} key={bucket.id}>
            <button
              disabled={!card}
              type="button"
              onClick={() => choose(bucket.id, bucket.label)}
            >
              {bucket.label}
              <HomeText text={bucket.label} />
            </button>
            <ul aria-label={`Cards in ${bucket.label}`}>
              {placedCards
                .filter(({ bucketId }) => bucketId === bucket.id)
                .map(({ id, photo, text }) => (
                  <li key={id}>
                    <Photo decorative id={photo} />
                    <div>
                      {text}
                      <HomeText text={text} />
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <Feedback
        good={!card || (message?.good ?? false)}
        text={card ? (message?.text ?? null) : sort.done}
        home={card ? message?.home : undefined}
      />
      {card ? null : (
        <button className={styles.mainButton} type="button" onClick={onNext}>
          Now you say it
          <HomeText text="Now you say it" />
        </button>
      )}
    </>
  )
}

function SayStep({ onNext, stop }: StepProps) {
  const [choices, setChoices] = useState<Record<string, RiverOption>>({})
  const [latest, setLatest] = useState<RiverOption | null>(null)
  const { say } = stop
  const { language, translate } = useHomeLanguage()
  const prompt = splitPrompt(say.prompt)
  const homeLine = translate(say.prompt)
  const homePrompt = homeLine ? splitPrompt(homeLine) : undefined
  const ready = say.parts.every(({ id }) => choices[id]?.correct)
  const sentence = sayAnswer(
    say.parts.map(({ id, starter }) => ({
      id,
      starter,
      text: choices[id]?.text,
    })),
  )
  const home = language
    ? homeSentence(
        language.id,
        say.parts.map(({ id, starter }) => ({
          newSentence: id === 'notice',
          starter: translate(starter),
          ending: translate(choices[id]?.text ?? ''),
        })),
      )
    : undefined

  return (
    <>
      <StepHeading small>Build your answer</StepHeading>
      {prompt.notes.length > 0 ? (
        <ul className={styles.askNotes}>
          {prompt.notes.map((note, index) => (
            <li key={note}>
              {note}
              <HomeText text={note} home={homePrompt?.notes[index]} />
            </li>
          ))}
        </ul>
      ) : null}
      <div className={styles.askBubble}>
        <p>
          <small>
            Your teacher asks
            <HomeText text="Your teacher asks" />
          </small>
          <strong>
            “{prompt.question}”
            <HomeText text={prompt.question} home={homePrompt?.question} />
          </strong>
        </p>
        <SpeakButton label="Hear the question" text={say.prompt} />
      </div>
      {say.parts.map((part) => (
        <fieldset className={styles.sayPart} key={part.id}>
          <legend>
            {part.starter}…
            <HomeText text={part.starter} />
          </legend>
          <div className={styles.options}>
            {part.options.map((option) => (
              <OptionButton
                key={option.id}
                option={option}
                picked={choices[part.id]?.id === option.id}
                onPick={() => {
                  setChoices((current) => ({ ...current, [part.id]: option }))
                  setLatest(option)
                  playEffect(option.correct ? 'correct' : 'tryAgain')
                }}
              />
            ))}
          </div>
        </fieldset>
      ))}
      {ready ? (
        <div className={styles.sentence} aria-live="polite">
          <small>
            Say it out loud to someone near you
            <HomeText text="Say it out loud to someone near you" />
          </small>
          <p>
            “{sentence}”{home ? <HomeText text={sentence} home={home} /> : null}
          </p>
          <div>
            <button
              className={styles.quietButton}
              type="button"
              onClick={() => speak(sentence)}
            >
              <SpeakerIcon />
              <span>
                Hear it first
                <HomeText text="Hear it first" />
              </span>
            </button>
            <button
              className={styles.mainButton}
              type="button"
              onClick={onNext}
            >
              I said it!
              <HomeText text="I said it!" />
            </button>
          </div>
        </div>
      ) : (
        <Feedback
          good={latest?.correct ?? false}
          text={latest?.feedback ?? null}
        />
      )}
    </>
  )
}

function WinStep({
  completed,
  stop,
}: {
  completed: string[]
  stop: RiverStopContent
}) {
  const { translate } = useHomeLanguage()
  const allDone = completed.length === useRiver().stops.length
  const next = getNextStop({ completed })

  return (
    <div className={styles.win}>
      <WinScene world="river" />
      <StepHeading homeOf={stop.word}>{`You know “${stop.word}”!`}</StepHeading>
      <p className={styles.winMeaning}>
        {stop.meaning}{' '}
        <SpeakButton
          label="Hear the meaning"
          text={`${stop.word}. ${stop.meaning}`}
          home={joinHome(translate(stop.word), translate(stop.meaning), '. ')}
        />
        <HomeText text={stop.meaning} />
      </p>
      <p>
        {stop.display.body}
        <HomeText text={stop.display.body} />
      </p>
      <NewCostumes />
      <DisplayBoard completed={completed} />
      <div className={styles.winLinks}>
        {allDone ? (
          <Link className={styles.mainButton} to="/river/challenge">
            What did my teacher mean?
            <HomeText text="What did my teacher mean?" />
          </Link>
        ) : (
          <Link className={styles.mainButton} to={`/river/${next.id}`}>
            Next: {next.word}
          </Link>
        )}
        <Link className={styles.quietButton} to="/river">
          Back to the river
          <HomeText text="Back to the river" />
        </Link>
      </div>
    </div>
  )
}

function StopPlayer({ stop }: { stop: RiverStopContent }) {
  const { goToStep, progress } = useRiverProgress()
  const [step, setStep] = useState(() => progress.steps[stop.id] ?? 0)

  useEffect(() => stopSpeaking, [step])

  function onNext() {
    goToStep(stop.id, step + 1)
    setStep(step + 1)
    if (step + 1 === stepNames.length - 1) playEffect('win')
    window.scrollTo?.({ top: 0 })
  }

  return (
    <Page>
      <TopBar back="/river" backLabel="River" title={stop.word}>
        <ol aria-label="Steps">
          {stepNames.map((name, index) => (
            <li
              aria-current={index === step ? 'step' : undefined}
              className={index <= step ? styles.stepOn : ''}
              key={name}
            >
              {name}
            </li>
          ))}
        </ol>
      </TopBar>
      <section className={styles.playCard}>
        {step === 0 ? <HearStep stop={stop} onNext={onNext} /> : null}
        {step === 1 ? <SortStep stop={stop} onNext={onNext} /> : null}
        {step === 2 ? <SayStep stop={stop} onNext={onNext} /> : null}
        {step === 3 ? (
          <WinStep stop={stop} completed={progress.completed} />
        ) : null}
      </section>
    </Page>
  )
}

export function RiverStop() {
  const { stopId } = useParams()
  const { stops, topic } = useRiver()
  const stop = stops.find(({ id }) => id === stopId)

  if (!stop) {
    return (
      <Page>
        <section className={styles.playCard}>
          <h1>This stop is not on the river yet.</h1>
          <Link className={styles.mainButton} to="/river">
            Back to the river
          </Link>
        </section>
      </Page>
    )
  }

  // The key gives each stop a fresh start when moving straight to the next one.
  return <StopPlayer key={`${topic.id} ${stop.id}`} stop={stop} />
}
