import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../app/PlaceholderPage'
import { places } from '../../content/places'
import type {
  PlaceContent,
  PlaceTrail,
  PlaceWord,
} from '../../content/schemas/places'
import { playEffect } from '../../lib/music'
import { speak, stopSpeaking } from '../../lib/speech'
import { WinScene } from '../games/WinScene'
import { NewCostumes } from '../costumes/NewCostumes'
import { PandaPicture } from '../costumes/PandaPicture'
import { useCostume } from '../costumes/useCostume'
import { saveStars } from '../games/gameStars'
import { NextAdventureButton } from '../journey/NextAdventure'
import { shuffle } from '../river/challengeRounds'
import { artUrl } from '../river/artUrl'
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
import styles from './Quest.module.css'

/** Points on a winding path that climbs from left to right. */
const pathPoint = (along: number) => ({
  left: `${7 + along * 84}%`,
  bottom: `${10 + along * 38 + Math.sin(along * 9) * 7}%`,
})

function Path({
  found,
  place,
  total,
}: {
  found: number
  place: PlaceContent
  total: number
}) {
  const costume = useCostume()
  return (
    <div
      aria-label={`${found} of ${total} words found`}
      className={styles.path}
      role="img"
      style={{ backgroundImage: `url(${artUrl(place.id)})` }}
    >
      {Array.from({ length: total }, (_, index) => (
        <span
          className={`${styles.marker} ${index < found ? styles.found : ''}`}
          key={index}
          style={pathPoint((index + 1) / total)}
        >
          {index < found ? place.marker : ''}
        </span>
      ))}
      <span className={styles.walker} style={pathPoint(found / total)}>
        <span className={styles.hop} key={found}>
          <PandaPicture alive costume={costume} />
        </span>
      </span>
    </div>
  )
}

function Meet({ onReady, words }: { onReady: () => void; words: PlaceWord[] }) {
  const [index, setIndex] = useState(0)
  const { translate } = useHomeLanguage()
  const item = words[index]
  const word = item?.word
  useEffect(() => {
    if (word) speak(word)
    return stopSpeaking
  }, [word])
  if (!item) return null

  const isLast = index === words.length - 1
  const label = isLast ? 'I am ready to play' : 'Next word'
  return (
    <>
      <div
        className={`${styles.meet} ${item.photo ? styles.meetPhoto : ''}`}
        key={item.id}
      >
        {item.photo ? (
          <Photo className={styles.wordPhoto} id={item.photo} />
        ) : (
          <span aria-hidden="true" className={styles.wordIcon}>
            {item.icon}
          </span>
        )}
        <div>
          <p className={styles.kicker}>
            Meet the word
            <HomeText text="Meet the word" />
          </p>
          <StepHeading>{item.word}</StepHeading>
          <p className={styles.meaning}>
            {item.meaning}
            <HomeText text={item.meaning} />
          </p>
        </div>
        <SpeakButton
          home={joinHome(translate(item.word), translate(item.meaning), '. ')}
          label={`Hear ${item.word}`}
          text={`${item.word}. ${item.meaning}`}
        />
      </div>
      <p
        className={styles.count}
        aria-label={`${index + 1} of ${words.length}`}
        role="img"
      >
        {words.map(({ id }, dot) => (
          <span className={dot <= index ? styles.dotOn : ''} key={id} />
        ))}
      </p>
      <button
        className={river.mainButton}
        type="button"
        onClick={() => {
          playEffect('collect')
          if (isLast) onReady()
          else setIndex(index + 1)
        }}
      >
        {label}
        <HomeText text={label} />
      </button>
    </>
  )
}

function Question({
  choices,
  onDone,
  place,
  word,
}: {
  choices: PlaceWord[]
  onDone: (missed: boolean) => void
  place: PlaceContent
  word: PlaceWord
}) {
  const [picked, setPicked] = useState<PlaceWord | null>(null)
  const [missed, setMissed] = useState(false)
  const { translate } = useHomeLanguage()
  const solved = picked?.id === word.id

  useEffect(() => {
    speak(word.clue)
    return stopSpeaking
  }, [word.clue])

  function pick(choice: PlaceWord) {
    if (solved) return
    setPicked(choice)
    playEffect(choice.id === word.id ? 'correct' : 'tryAgain')
    if (choice.id !== word.id) setMissed(true)
  }

  return (
    <>
      <StepHeading>{place.question}</StepHeading>
      <div className={styles.clue}>
        <p>
          {word.clue}
          <HomeText text={word.clue} />
        </p>
        <SpeakButton label="Hear the story" text={word.clue} />
      </div>
      <div
        className={`${river.options} ${
          choices.every(({ photo }) => photo) ? styles.photoChoices : ''
        }`}
      >
        {choices.map((choice) => (
          <button
            aria-pressed={picked?.id === choice.id}
            className={`${river.option} ${styles.wordChoice} ${
              picked?.id === choice.id
                ? solved
                  ? river.right
                  : river.wrong
                : ''
            }`}
            key={choice.id}
            type="button"
            onClick={() => pick(choice)}
          >
            {choice.photo ? (
              <Photo decorative id={choice.photo} />
            ) : (
              <span aria-hidden="true">{choice.icon}</span>
            )}
            <strong>{choice.word}</strong>
          </button>
        ))}
      </div>
      <Feedback
        good={solved}
        home={
          picked
            ? joinHome(
                `“${picked.word}” = ${translate(picked.word) ?? ''}`,
                translate(picked.meaning),
                '. ',
              )
            : undefined
        }
        text={picked ? `“${picked.word}”: ${picked.meaning}` : null}
      />
      {solved ? (
        <button
          className={river.mainButton}
          type="button"
          onClick={() => onDone(missed)}
        >
          Keep going
          <HomeText text="Keep going" />
        </button>
      ) : null}
    </>
  )
}

function Win({
  missed,
  onReplay,
  place,
  stars,
}: {
  missed: PlaceWord[]
  onReplay: () => void
  place: PlaceContent
  stars: number
}) {
  const { translate } = useHomeLanguage()
  const message = missed.length
    ? 'Remember these:'
    : 'You got everything right!'
  return (
    <div className={river.win}>
      <WinScene
        stars={stars}
        world={place.id === 'peaks' ? 'sky' : 'lanterns'}
      />
      <StepHeading>You found every word!</StepHeading>
      <NewCostumes />
      <p>
        {message}
        <HomeText text={message} />
      </p>
      {missed.length ? (
        <ul className={river.practiseList}>
          {missed.map(({ id, meaning, word }) => (
            <li key={id}>
              <div>
                <strong>
                  {word}
                  <HomeText text={word} />
                </strong>
                {meaning}
                <HomeText text={meaning} />
              </div>
              <SpeakButton
                home={joinHome(translate(word), translate(meaning), '. ')}
                label={`Hear ${word}`}
                text={`${word}. ${meaning}`}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <div className={river.winLinks}>
        <NextAdventureButton />
        <Link
          className={river.quietButton}
          to={`/games/sky-panda?words=${place.id}`}
        >
          Fly with these words
          <HomeText text="Fly with these words" />
        </Link>
        <button className={river.quietButton} type="button" onClick={onReplay}>
          Play again
          <HomeText text="Play again" />
        </button>
      </div>
    </div>
  )
}

const withChoices = (place: PlaceContent, word: PlaceWord) => {
  const others = place.trails
    .flatMap(({ words }) => words)
    .filter(({ id }) => id !== word.id)
  return { word, choices: shuffle([word, ...shuffle(others).slice(0, 2)]) }
}

function TrailPlayer({
  place,
  trail,
}: {
  place: PlaceContent
  trail: PlaceTrail
}) {
  const { words } = trail
  const newQueue = () => shuffle(words).map((word) => withChoices(place, word))
  const [ready, setReady] = useState(false)
  const [queue, setQueue] = useState(newQueue)
  const [turn, setTurn] = useState(0)
  const [found, setFound] = useState(0)
  const [missed, setMissed] = useState<PlaceWord[]>([])
  const [stars, setStars] = useState(0)
  const question = queue[0]

  function onDone(wasMissed: boolean) {
    if (!question) return
    const { word } = question
    // A missed word comes back at the end, with new choices.
    const rest = queue.slice(1)
    const nextQueue = wasMissed ? [...rest, withChoices(place, word)] : rest
    const nextMissed =
      wasMissed && !missed.includes(word) ? [...missed, word] : missed
    setMissed(nextMissed)
    setQueue(nextQueue)
    setTurn(turn + 1)
    if (!wasMissed) setFound(found + 1)
    if (nextQueue.length === 0) {
      const won = nextMissed.length === 0 ? 3 : nextMissed.length <= 2 ? 2 : 1
      saveStars(trail.id, 1, won)
      setStars(won)
      playEffect('win')
      window.scrollTo?.({ top: 0 })
    }
  }

  function onReplay() {
    setQueue(newQueue())
    setTurn(0)
    setFound(0)
    setMissed([])
  }

  return (
    <Page art={place.id}>
      <TopBar
        back={`/places/${place.id}`}
        backLabel={place.name}
        title={trail.name}
      />
      <section className={river.playCard}>
        {question ? (
          <>
            <Path found={found} place={place} total={words.length} />
            {ready ? (
              <Question
                {...question}
                key={turn}
                place={place}
                onDone={onDone}
              />
            ) : (
              <Meet words={words} onReady={() => setReady(true)} />
            )}
          </>
        ) : (
          <Win
            missed={missed}
            place={place}
            stars={stars}
            onReplay={onReplay}
          />
        )}
      </section>
    </Page>
  )
}

export function Trail() {
  const { placeId, trailId } = useParams()
  const place = places.find(({ id }) => id === placeId)
  const trail = place?.trails.find(({ id }) => id === trailId)
  if (!place || !trail) return <PlaceholderPage />
  return <TrailPlayer key={trail.id} place={place} trail={trail} />
}
