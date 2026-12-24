import { useSyncExternalStore } from 'react'
import { characters, retell, type CharacterId } from './characters'

const STORAGE_KEY = 'ib-quest:character:v1'
const listeners = new Set<() => void>()

function load(): CharacterId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return characters.find(({ id }) => id === saved)?.id ?? 'panda'
  } catch {
    return 'panda'
  }
}

let current = load()

export const getCharacter = () => current

export function setCharacter(id: CharacterId) {
  current = id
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

export function useCharacter() {
  const character = useSyncExternalStore(subscribe, getCharacter)
  return {
    character,
    /** Tells an English line about Panda with the chosen character. */
    tell: (text: string) => retell(character, text, 'en'),
  }
}
