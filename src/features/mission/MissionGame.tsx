import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../app/PlaceholderPage'
import { contentRegistry, getContentCopy } from '../../content/registry'
import type { MissionStep } from '../../content/schemas/mission'
import { Confetti } from '../../lib/Confetti'
import { playEffect } from '../../lib/music'
import { NewCostumes } from '../costumes/NewCostumes'
import { Stars } from '../games/GameList'
import { saveStars } from '../games/gameStars'
import { NextAdventureButton } from '../journey/NextAdventure'
import quest from '../quest/Quest.module.css'
import {
  Feedback,
  HomeText,
  Page,
  Panda,
  SpeakButton,
  StepHeading,
  TopBar,
} from '../river/parts'
import river from '../river/River.module.css'

type StepProps = {
  onReady: () => void
  step: MissionStep
}

function NextButton({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <button className={river.mainButton} type="button" onClick={onClick}>
      {label}
      <HomeText text={label} />
    </button>
  )
}

function StoryStep({ onReady, step }: StepProps) {
  if (step.type !== 'story') return null
  const story = [
    getContentCopy(step.bodyKey),
    'One learner wants a mountain poster. The other wants an ocean poster. They need one project together.',
  ]
  return (
    <>
      <StepHeading>Be Open-Minded</StepHeading>
      <div className={quest.posters} aria-hidden="true">
        <span>🧒🏽 🏔️</span>
        <span>🐠 👧🏻</span>
      </div>
      {story.map((text) => (
        <div className={quest.clue} key={text}>
          <p>
            {text}
            <HomeText text={text} />
          </p>
          <SpeakButton label="Hear the story" text={text} />
        </div>
      ))}
      <NextButton label="Let’s help them" onClick={onReady} />
    </>
  )
}

function TermStep({ onReady, step }: StepProps) {
  const [simple, setSimple] = useState(false)
  if (step.type !== 'term') return null

  const term = getContentCopy(step.termKey)
  const meaning = getContentCopy(
    step.definitionKey,
    simple ? 'simple' : 'standard',
  )
  const toggle = simple ? 'Show full English' : 'Show Simple English'
  return (
    <>
      <div className={quest.meet}>
        <span aria-hidden="true" className={quest.wordIcon}>
          🚪
        </span>
        <div>
          <p className={quest.kicker}>
            Today’s power word
            <HomeText text="Today’s power word" />
          </p>
          <StepHeading>{term}</StepHeading>
          <p className={quest.meaning}>
            {meaning}
            <HomeText text={meaning} />
          </p>
          <button
            aria-pressed={simple}
            className={river.wordsButton}
            type="button"
            onClick={() => setSimple(!simple)}
          >
            {toggle}
            <HomeText text={toggle} />
          </button>
        </div>
        <SpeakButton label={`Hear ${term}`} text={`${term}. ${meaning}`} />
      </div>
      <NextButton label="I understand" onClick={onReady} />
    </>
  )
}

function ComparisonStep({ onReady, step }: StepProps) {
  if (step.type !== 'exampleComparison') return null
  const examples = [
    { icon: '🌟', name: 'Open-minded', key: step.exampleKey },
    { icon: '🧱', name: 'Not yet', key: step.nonExampleKey },
  ]
  return (
    <>
      <StepHeading>{getContentCopy(step.promptKey)}</StepHeading>
      <div className={quest.examples}>
        {examples.map(({ icon, key, name }) => (
          <article key={name}>
            <span aria-hidden="true">{icon}</span>
            <h2>
              {name}
              <HomeText text={name} />
            </h2>
            <p>
              “{getContentCopy(key)}”
              <HomeText text={getContentCopy(key)} />
            </p>
          </article>
        ))}
      </div>
      <NextButton label="Try a choice" onClick={onReady} />
    </>
  )
}

function ChoiceStep({
  onMiss,
  onReady,
  step,
}: StepProps & { onMiss: () => void }) {
  const [selected, setSelected] = useState<string | null>(null)
  if (step.type !== 'choice') return null

  const isCorrect = selected === step.correctOptionId
  const feedback = selected
    ? getContentCopy(
        isCorrect ? step.correctFeedbackKey : step.retryFeedbackKey,
      )
    : null

  return (
    <>
      <StepHeading>{getContentCopy(step.promptKey)}</StepHeading>
      <div className={river.options}>
        {step.options.map(({ id, labelKey }) => {
          const text = getContentCopy(labelKey)
          const right = id === step.correctOptionId
          return (
            <div className={river.optionRow} key={id}>
              <button
                aria-pressed={selected === id}
                className={`${river.option} ${
                  selected === id ? (right ? river.right : river.wrong) : ''
                }`}
                type="button"
                onClick={() => {
                  if (isCorrect) return
                  setSelected(id)
                  playEffect(right ? 'correct' : 'tryAgain')
                  if (!right) onMiss()
                }}
              >
                {text}
                <HomeText text={text} />
              </button>
              <SpeakButton label={`Hear: ${text}`} text={text} />
            </div>
          )
        })}
      </div>
      <Feedback good={isCorrect} text={feedback} />
      {isCorrect ? (
        <NextButton label="Keep exploring" onClick={onReady} />
      ) : null}
    </>
  )
}

function ReflectionStep({ onReady, step }: StepProps) {
  const [reflection, setReflection] = useState('')
  if (step.type !== 'reflection') return null
  const starter = getContentCopy(step.sentenceStarterKey)
  const note = 'This practice answer stays on this screen and is not saved.'
  return (
    <>
      <StepHeading>{getContentCopy(step.promptKey)}</StepHeading>
      <label className={quest.reflection}>
        <span>
          {starter}
          <HomeText text={starter} />
        </span>
        <textarea
          maxLength={180}
          rows={3}
          value={reflection}
          onChange={(event) => setReflection(event.target.value)}
        />
      </label>
      <p className={river.instruction}>
        {note}
        <HomeText text={note} />
      </p>
      <NextButton label="Finish my mission" onClick={onReady} />
    </>
  )
}

function RewardStep({ stars, step }: { stars: number; step: MissionStep }) {
  if (step.type !== 'reward') return null
  const body = getContentCopy(step.bodyKey)
  return (
    <div className={river.win}>
      <Confetti />
      <Panda mood="happy" />
      <StepHeading>Mission complete!</StepHeading>
      <p className={quest.bigStars}>
        <Stars count={stars} />
      </p>
      <NewCostumes />
      <h2 className={quest.stampName}>
        <span aria-hidden="true">🏅 </span>
        {getContentCopy(step.titleKey)}
      </h2>
      <p>
        {body}
        <HomeText text={body} />
      </p>
      <div className={river.winLinks}>
        <NextAdventureButton />
      </div>
    </div>
  )
}

export function MissionGame() {
  const { missionId } = useParams()
  const mission = useMemo(
    () => contentRegistry.missions.find(({ id }) => id === missionId),
    [missionId],
  )
  const [stepIndex, setStepIndex] = useState(0)
  const [missed, setMissed] = useState(false)
  const step = mission?.steps[stepIndex]
  if (!mission || !step) return <PlaceholderPage />

  const { id, steps, titleKey } = mission
  const stars = missed ? 2 : 3

  function onReady() {
    const next = Math.min(stepIndex + 1, steps.length - 1)
    if (steps[next]?.type === 'reward') {
      saveStars(id, 1, stars)
      playEffect('win')
    }
    setStepIndex(next)
    window.scrollTo?.({ top: 0 })
  }

  const props = { onReady, step }
  return (
    <Page art="peaks">
      <TopBar
        back="/places/peaks"
        backLabel="Learner Profile Peaks"
        title={getContentCopy(titleKey)}
      />
      <section className={river.playCard}>
        <div
          aria-label="Mission progress"
          aria-valuemax={steps.length}
          aria-valuemin={0}
          aria-valuenow={stepIndex + 1}
          className={quest.progress}
          role="progressbar"
        >
          <span
            style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
        <StoryStep {...props} />
        <TermStep {...props} />
        <ComparisonStep {...props} />
        <ChoiceStep {...props} onMiss={() => setMissed(true)} />
        <ReflectionStep {...props} />
        <RewardStep stars={stars} step={step} />
      </section>
    </Page>
  )
}
