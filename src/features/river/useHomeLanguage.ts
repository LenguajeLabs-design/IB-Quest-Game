import { useSyncExternalStore } from 'react'
import { characters, retell, type CharacterId } from '../characters/characters'
import { useCharacter } from '../characters/useCharacter'
import {
  placeContentTranslations,
  placeUiTranslations,
} from '../../content/data/place-translations'
import {
  riverContentTranslations,
  riverUiTranslations,
} from '../../content/data/river-translations'
import {
  findHomeLanguage,
  type HomeLanguage,
} from '../../content/homeLanguages'

const STORAGE_KEY = 'ib-quest:home-language:v1'
const translations: Record<string, Record<HomeLanguage, string>> = {
  ...riverContentTranslations,
  ...riverUiTranslations,
  ...placeContentTranslations,
  ...placeUiTranslations,
}
// Lines about Panda can also be found by the way other characters tell them.
const allTranslations = Object.fromEntries(
  Object.entries(translations).flatMap(([text, lines]) =>
    characters.map(({ id }) => [retell(id, text, 'en'), lines]),
  ),
)

/** The home-language version, or undefined when it is missing. */
export function translateTo(
  id: HomeLanguage,
  text: string,
  character: CharacterId = 'panda',
) {
  const line = allTranslations[text]?.[id]
  return line && retell(character, line, id)
}

const listeners = new Set<() => void>()

function load(): HomeLanguage | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return findHomeLanguage(saved)?.id ?? null
  } catch {
    return null
  }
}

let current = load()

export function setHomeLanguage(id: string) {
  current = findHomeLanguage(id)?.id ?? null
  try {
    window.localStorage.setItem(STORAGE_KEY, current ?? '')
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

export function useHomeLanguage() {
  const id = useSyncExternalStore(subscribe, () => current)
  const { character } = useCharacter()

  return {
    language: findHomeLanguage(id),
    /** The home-language version, or undefined when support is off or missing. */
    translate: (text: string) =>
      id ? translateTo(id, text, character) : undefined,
  }
}
