import { useSyncExternalStore } from 'react'
import { characters, retell } from '../characters/characters'
import { useCharacter } from '../characters/useCharacter'
import { riverContent, riverTopics } from '../../content/river'
import type { RiverContent, TopicId } from '../../content/schemas/river'

const STORAGE_KEY = 'ib-quest:topic:v1'
const listeners = new Set<() => void>()

function find(id: string | null) {
  return riverTopics.find(({ topic }) => topic.id === id) ?? riverContent
}

function load() {
  try {
    return find(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return riverContent
  }
}

let current = load()

export function setTopic(id: TopicId) {
  current = find(id)
  try {
    window.localStorage.setItem(STORAGE_KEY, id)
  } catch {
    // The choice still works until the page closes.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** The same content, with every line told about the chosen character. */
function tellAll<Part>(part: Part, tell: (text: string) => string): Part {
  if (typeof part === 'string') return tell(part) as Part
  if (Array.isArray(part))
    return part.map((item) => tellAll(item, tell)) as Part
  if (part && typeof part === 'object')
    return Object.fromEntries(
      Object.entries(part).map(([key, value]) => [key, tellAll(value, tell)]),
    ) as Part
  return part
}

const told = new Map<string, RiverContent>(
  characters.flatMap(({ id }) =>
    riverTopics.map((river): [string, RiverContent] => [
      `${id} ${river.topic.id}`,
      tellAll(river, (text) => retell(id, text, 'en')),
    ]),
  ),
)

/** The content for the topic that the player is inquiring into. */
export function useRiver() {
  const river = useSyncExternalStore(subscribe, () => current)
  const { character } = useCharacter()
  return told.get(`${character} ${river.topic.id}`) ?? river
}
