import type { RiverContent } from '../../content/schemas/river'
import { getSkyWords, type WordSetId } from '../words/wordSets'
import type { Act } from './Diorama'
import type { Game, Level } from './Game'
import { NoteGulp } from './NoteGulp'
import type { World } from './scenery'
import { RiverHop } from './RiverHop'
import { SkyPanda } from './SkyPanda'
import { TumblingNotes } from './TumblingNotes'

type GameInfo = {
  /** The child can choose which words to play with. */
  hasWordSets?: boolean
  create: (level: Level, river: RiverContent, words: WordSetId) => Game
  /** What Panda does in the picture of this game. */
  act: Act
  goal: string
  how: string
  /** For its stamp in the passport. */
  icon: string
  id: string
  keys: string
  name: string
  world: World
  /** What is new in each level. */
  twists: Record<Level, string>
}

export const games: GameInfo[] = [
  {
    id: 'sky-panda',
    icon: '🪁',
    name: 'Sky Panda',
    act: 'fly',
    world: 'sky',
    goal: 'Fly to what your teacher means.',
    how: 'Hold to fly up. Let go to float down.',
    keys: 'Space',
    twists: {
      1: 'Catch the meaning.',
      2: 'Watch out for storm clouds!',
      3: 'Now find the word for each meaning.',
    },
    hasWordSets: true,
    create: (level, _river, words) => new SkyPanda(level, getSkyWords(words)),
  },
  {
    id: 'river-hop',
    icon: '🍃',
    name: 'River Hop',
    act: 'hop',
    world: 'river',
    goal: 'Hop along the steps of inquiry in the right order.',
    how: 'Hold to move the leaf. Let go to hop to it.',
    keys: 'Space',
    twists: {
      1: 'Put the steps in order.',
      2: 'The stones move! Read what each step means.',
      3: 'What comes before? What comes after?',
    },
    create: (level) => new RiverHop(level),
  },
  {
    id: 'note-gulp',
    icon: '🫧',
    name: 'Note Gulp',
    act: 'gulp',
    world: 'reef',
    goal: 'Gulp only the notes that fit the line of inquiry.',
    how: 'Hold and slide to move Panda. He breathes in while you hold.',
    keys: '↑ ↓ + Space',
    twists: {
      1: 'Gulp three notes for each line.',
      2: 'The notes are faster. Gulp four each time.',
      3: 'Surprise! Gulp every note except one kind.',
    },
    create: (level, river) => new NoteGulp(level, river),
  },
  {
    id: 'tumbling-notes',
    icon: '🧱',
    name: 'Tumbling Notes',
    act: 'sort',
    world: 'lanterns',
    goal: 'Sort each falling note before it lands.',
    how: 'Tap a column to move the note. Tap it again to drop it.',
    keys: '← → ↓',
    twists: {
      1: 'Fill the rows.',
      2: 'It starts with stones, and notes fall faster.',
      3: 'The columns swap places!',
    },
    create: (level, river) => new TumblingNotes(level, river),
  },
]
