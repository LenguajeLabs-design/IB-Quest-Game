import type { Game } from './Game'
import { NoteGulp } from './NoteGulp'
import { RiverHop } from './RiverHop'
import { SkyPanda } from './SkyPanda'
import { TumblingNotes } from './TumblingNotes'

type GameInfo = {
  create: () => Game
  goal: string
  how: string
  icon: string
  id: string
  keys: string
  name: string
}

export const games: GameInfo[] = [
  {
    id: 'sky-panda',
    name: 'Sky Panda',
    icon: '🪁',
    goal: 'Fly to what your teacher means.',
    how: 'Hold to fly up. Let go to float down.',
    keys: 'Space',
    create: () => new SkyPanda(),
  },
  {
    id: 'river-hop',
    name: 'River Hop',
    icon: '🍃',
    goal: 'Hop along the steps of inquiry in the right order.',
    how: 'Hold to move the leaf. Let go to hop to it.',
    keys: 'Space',
    create: () => new RiverHop(),
  },
  {
    id: 'note-gulp',
    name: 'Note Gulp',
    icon: '🫧',
    goal: 'Gulp only the notes that fit the line of inquiry.',
    how: 'Hold and slide to move Panda. He breathes in while you hold.',
    keys: '↑ ↓ + Space',
    create: () => new NoteGulp(),
  },
  {
    id: 'tumbling-notes',
    name: 'Tumbling Notes',
    icon: '🧱',
    goal: 'Sort each falling note before it lands.',
    how: 'Tap a column to move the note. Tap it again to drop it.',
    keys: '← → ↓',
    create: () => new TumblingNotes(),
  },
]
