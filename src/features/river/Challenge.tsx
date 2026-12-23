import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { riverContent } from '../../content/river'
import type { RiverOption } from '../../content/schemas/river'
import { playEffect } from '../../lib/music'
import { NewCostumes } from '../costumes/NewCostumes'
import { MusicButton } from '../../lib/MusicButton'
import { speak, stopSpeaking } from '../../lib/speech'
import {
  challengeWords,
  makeRound,
  shuffle,
  type ChallengeRound,
} from './challengeRounds'
import { joinHome } from './homeSentence'
import {
  Feedback,
  HomeText,
  LanguagePicker,
  OptionButton,
  Panda,
  SpeakButton,
  StepHeading,
} from './parts'
import { useRiverProgress } from './progress'
import styles from './River.module.css'
import { useHomeLanguage } from './useHomeLanguage'

type RoundProps = {
  isLast: (missed: boolean) => boolean
  onDone: (missed: boolean) => void
  round: ChallengeRound
}

function Round({ isLast, onDone, round }: RoundProps) {
  const [picked, setPicked] = useState<RiverOption | null>(null)
  const [missed, setMissed] = useState(false)
  const [showWords, setShowWords] = useState(false)
  const { translate } = useHomeLanguage()
  const { teacherSays, word } = round
  const solved = picked?.correct ?? false
  const nextLabel = isLast(missed) ? 'See my stars' : 'Next question'

  useEffect(() => {
    speak(teacherSays)
    return stopSpeaking
  }, [teacherSays])

  function pick(option: RiverOption) {
    if (solved) return
    setPicked(option)
    playEffect(option.correct ? 'correct' : 'tryAgain')
    if (!option.correct) setMissed(true)
  }

  let feedback: string | null = null
  let home: string | undefined
  if (picked) {
    const pickedHome = translate(picked.feedback)
    if (solved) {
      feedback = `“${word.word}”: ${word.meaning}`
      home = joinHome(
        pickedHome && `“${word.word}” = ${pickedHome}`,
        translate(word.meaning),
        '. ',
      )
    } else {
      feedback = `That matches “${picked.feedback}”. Listen again.`
      home = joinHome(
        joinHome(
          translate('That matches:'),
          pickedHome && `“${picked.feedback}” = ${pickedHome}.`,
        ),
        translate('Listen again.'),
      )
    }
  }

  return (
    <>
      <StepHeading>What should you do?</StepHeading>
      <div className={styles.listen}>
        <Panda mood={picked ? (solved ? 'happy' : 'thinking') : 'calm'} />
        <div>
          <button
            className={styles.teacherBubble}
            type="button"
            onClick={() => speak(teacherSays)}
          >
            <small>
              Your teacher says
              <HomeText text="Your teacher says" />
            </small>
            {showWords || solved ? (
              <span>
                “{teacherSays}”
                <HomeText text={teacherSays} />
              </span>
            ) : (
              <span>
                Listen to your teacher
                <HomeText text="Listen to your teacher" />
              </span>
            )}
            <span aria-hidden="true">🔊</span>
          </button>
          {showWords || solved ? null : (
            <button
              className={styles.wordsButton}
              type="button"
              onClick={() => setShowWords(true)}
            >
              Show the words
              <HomeText text="Show the words" />
            </button>
          )}
        </div>
      </div>
      <div className={styles.options}>
        {round.options.map((option) => (
          <OptionButton
            key={option.id}
            option={option}
            picked={picked?.id === option.id}
            onPick={() => pick(option)}
          />
        ))}
      </div>
      <Feedback good={solved} home={home} text={feedback} />
      {solved ? (
        <button
          className={styles.mainButton}
          type="button"
          onClick={() => onDone(missed)}
        >
          {nextLabel}
          <HomeText text={nextLabel} />
        </button>
      ) : null}
    </>
  )
}

function Results({
  missedIds,
  onReplay,
}: {
  missedIds: string[]
  onReplay: () => void
}) {
  const { translate } = useHomeLanguage()
  const practise = challengeWords.filter(({ id }) => missedIds.includes(id))
  const message = practise.length
    ? 'You found every answer. Practise these words again:'
    : 'You understood every word the first time!'

  return (
    <div className={styles.win}>
      <Panda mood="happy" />
      <StepHeading>You are ready for your teacher!</StepHeading>
      <p className={styles.winMeaning}>
        {challengeWords.length - practise.length} / {challengeWords.length}{' '}
        <span aria-hidden="true">⭐</span>
      </p>
      <p>
        {message}
        <HomeText text={message} />
      </p>
      <NewCostumes />
      {practise.length ? (
        <ul className={styles.practiseList}>
          {practise.map(({ id, meaning, word }) => (
            <li key={id}>
              <div>
                <strong>
                  {riverContent.stops.some((stop) => stop.id === id) ? (
                    <Link to={`/river/${id}`}>{word}</Link>
                  ) : (
                    word
                  )}
                  <HomeText text={word} />
                </strong>
                {meaning}
                <HomeText text={meaning} />
              </div>
              <SpeakButton
                label={`Hear ${word}`}
                text={`${word}. ${meaning}`}
                home={joinHome(translate(word), translate(meaning), '. ')}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <div className={styles.winLinks}>
        <button className={styles.mainButton} type="button" onClick={onReplay}>
          Play again
          <HomeText text="Play again" />
        </button>
        <Link className={styles.quietButton} to="/river">
          Back to the river
          <HomeText text="Back to the river" />
        </Link>
      </div>
    </div>
  )
}

const newGame = () => shuffle(challengeWords).map(makeRound)

export function Challenge() {
  const { saveChallenge } = useRiverProgress()
  const [queue, setQueue] = useState(newGame)
  const [turn, setTurn] = useState(0)
  const [solvedIds, setSolvedIds] = useState<string[]>([])
  const [missedIds, setMissedIds] = useState<string[]>([])
  const round = queue[0]

  function onDone(missed: boolean) {
    if (!round) return
    const { id } = round.word
    // A missed word comes back later, with a new sentence and new choices.
    const rest = queue.slice(1)
    const nextQueue = missed ? [...rest, makeRound(round.word)] : rest
    const nextMissed =
      missed && !missedIds.includes(id) ? [...missedIds, id] : missedIds
    setMissedIds(nextMissed)
    if (!missed) setSolvedIds([...solvedIds, id])
    setQueue(nextQueue)
    setTurn(turn + 1)
    window.scrollTo?.({ top: 0 })
    if (nextQueue.length === 0) {
      playEffect('win')
      saveChallenge(challengeWords.length - nextMissed.length)
    }
  }

  function onReplay() {
    setQueue(newGame())
    setTurn(0)
    setSolvedIds([])
    setMissedIds([])
  }

  return (
    <main className={styles.stopPage} id="main-content">
      <div className={styles.topbar}>
        <Link to="/river" aria-label="Back to the river">
          <span aria-hidden="true">←</span> River
        </Link>
        <strong>What did my teacher mean?</strong>
        <div className={styles.toolbar}>
          <LanguagePicker />
          <MusicButton className={styles.speakButton} />
        </div>
      </div>
      <section className={styles.playCard}>
        {round ? (
          <>
            <ul
              aria-label={`${solvedIds.length} of ${challengeWords.length} words done`}
              className={styles.stars}
            >
              {challengeWords.map(({ id }, index) => (
                <li
                  aria-hidden="true"
                  className={index < solvedIds.length ? styles.starWon : ''}
                  key={id}
                >
                  {index < solvedIds.length ? '★' : '☆'}
                </li>
              ))}
            </ul>
            <Round
              key={turn}
              round={round}
              isLast={(missed) => queue.length === 1 && !missed}
              onDone={onDone}
            />
          </>
        ) : (
          <Results missedIds={missedIds} onReplay={onReplay} />
        )}
      </section>
    </main>
  )
}
