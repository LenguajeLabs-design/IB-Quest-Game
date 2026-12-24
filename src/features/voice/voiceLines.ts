import { homeLanguages, type HomeLanguage } from '../../content/homeLanguages'
import { places } from '../../content/places'
import { contentRegistry, getContentCopy } from '../../content/registry'
import { riverTopics } from '../../content/river'
import { characters, retell } from '../characters/characters'
import { games } from '../games/gameList'
import { getNotes } from '../games/notes'
import { getAdventures } from '../journey/adventures'
import { homeSentence, joinHome } from '../river/homeSentence'
import { challengeWords } from '../river/challengeRounds'
import { translateTo } from '../river/useHomeLanguage'
import { sayAnswer } from '../river/sayAnswer'
import { wordSets } from '../words/wordSets'

export type VoiceLine = { language: string; text: string }

/** What Panda says at the top of a page, and other lines on their own. */
const greetings = [
  'Which step comes first?',
  'What comes next?',
  'You did it! I am ready to talk about my inquiry.',
  'You finished the stops! Now try the big challenge.',
  'Help me get ready for my PYPx! I need to learn what my teacher’s words mean.',
  'You have every stamp! You are ready for the PYPx.',
  'Fill your explorer’s passport with stamps.',
  'Collect every word. Tap one to hear it.',
  'Play to earn costumes. Panda wears them everywhere!',
  'Four games. Three levels each. Win stars and new costumes!',
  'One learner wants a mountain poster. The other wants an ocean poster. They need one project together.',
]

type Translate = (text: string) => string | undefined
type Line = {
  home?: (translate: Translate) => string | undefined
  text: string
}

const sameLine = (text: string): Line => ({
  text,
  home: (translate) => translate(text),
})
const withMeaning = (word: string, meaning: string): Line => ({
  text: `${word}. ${meaning}`,
  home: (translate) => joinHome(translate(word), translate(meaning), '. '),
})

function missionLines() {
  return contentRegistry.missions
    .flatMap(({ steps }) => steps)
    .flatMap((step): Line[] => {
      if (step.type === 'story') return [sameLine(getContentCopy(step.bodyKey))]
      if (step.type === 'term')
        return (['simple', 'standard'] as const).map((register) => ({
          text: `${getContentCopy(step.termKey)}. ${getContentCopy(step.definitionKey, register)}`,
        }))
      if (step.type === 'choice')
        return step.options.map(({ labelKey }) =>
          sameLine(getContentCopy(labelKey)),
        )
      return []
    })
}

function riverLines() {
  return riverTopics.flatMap((river) => {
    const { lines, notes } = getNotes(river)
    return [
      ...river.stops.flatMap(({ hear, say, sort }) => [
        ...[hear.scene, hear.teacherSays, sort.instruction, say.prompt].map(
          sameLine,
        ),
        ...hear.options.map(({ text }) => sameLine(text)),
        ...sort.cards.map(({ text }) => sameLine(text)),
        ...say.parts
          .flatMap(({ options }) => options)
          .map(({ text }) => sameLine(text)),
      ]),
      ...river.stops.map(({ meaning, word }) => withMeaning(word, meaning)),
      ...lines.map(({ label }) => sameLine(label)),
      ...notes.flatMap(({ bucketId, text }): Line[] => {
        const label = lines.find(({ id }) => id === bucketId)?.label ?? ''
        return [
          sameLine(text),
          {
            text: `${text.replace(/\.$/, '')}. ${label}`,
            home: (translate) => joinHome(translate(text), translate(label)),
          },
        ]
      }),
    ]
  })
}

/** Every full answer a child can build, with the sentence in each language. */
function answers(language?: HomeLanguage) {
  return riverTopics
    .flatMap(({ stops }) => stops)
    .flatMap(({ say }) => {
      const correct = say.parts.map(({ options }) =>
        options.filter((option) => option.correct),
      )
      const choices = correct.reduce<string[][]>(
        (sets, options) =>
          sets.flatMap((set) => options.map(({ text }) => [...set, text])),
        [[]],
      )
      return choices.map((texts) => {
        const parts = say.parts.map(({ id, starter }, index) => ({
          id,
          starter,
          text: texts[index] ?? '',
        }))
        if (!language) return sayAnswer(parts)
        return homeSentence(
          language,
          parts.map(({ id, starter, text }) => ({
            newSentence: id === 'notice',
            starter: translateTo(language, starter),
            ending: translateTo(language, text),
          })),
        )
      })
    })
}

function adventureLines(): Line[] {
  const next = [
    ...getAdventures().map(({ name, where }) => [name, where]),
    ...riverTopics.flatMap(({ stops }) =>
      stops.map(({ goal, word }) => [word, goal]),
    ),
    ['Panda’s Arcade', 'You have every stamp! You are ready for the PYPx.'],
  ]
  return next.map(([title, text]) => ({
    text: `Your next adventure is ${title}. ${text}`,
  }))
}

/** Every line the game reads aloud. Each one needs a recording. */
export function getVoiceLines(): VoiceLine[] {
  const lines: Line[] = [
    ...greetings.map(sameLine),
    ...places.map(({ intro }) => sameLine(intro)),
    ...games.map(({ how }) => sameLine(how)),
    ...wordSets
      .flatMap(({ words }) => words)
      .flatMap(({ meaning, word }) => [
        sameLine(word),
        sameLine(meaning),
        withMeaning(word, meaning),
      ]),
    ...places
      .flatMap(({ trails }) => trails)
      .flatMap(({ words }) => words)
      .map(({ clue }) => sameLine(clue)),
    ...challengeWords.flatMap(({ action, teacherSays }) => [
      sameLine(action),
      ...teacherSays.map(sameLine),
    ]),
    ...riverLines(),
    ...missionLines(),
    ...adventureLines(),
  ]
  const english = [...lines.map(({ text }) => text), ...answers()].map(
    (text) => ({ language: 'en', text: text ?? '' }),
  )
  const home = homeLanguages.flatMap(({ id, voice }) =>
    [
      ...lines.map((line) => line.home?.((text) => translateTo(id, text))),
      ...answers(id),
    ].map((text) => ({ language: voice, text: text ?? '' })),
  )
  // Lines about Panda are recorded for every character.
  const all = characters.flatMap(({ id }) =>
    [...english, ...home].map(({ language, text }) => {
      const told = homeLanguages.find(({ voice }) => voice === language)?.id
      return { language, text: retell(id, text, told ?? 'en') }
    }),
  )
  const unique = new Map(
    all
      .filter(({ text }) => text)
      .map((line) => [`${line.language}:${line.text}`, line]),
  )
  return [...unique.values()]
}
