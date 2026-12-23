import { useSyncExternalStore } from 'react'
import { z } from 'zod'
import { costumes, earnedCostumes, type CostumeId } from './costumes'

const STORAGE_KEY = 'ib-quest:costume:v1'
const known = costumes.map(({ id }) => id)
const SavedSchema = z.object({
  wearing: z.enum(known),
  /** Costumes the player has already been told about. */
  seen: z.array(z.string()),
})
type Saved = z.infer<typeof SavedSchema>

const first: Saved = { wearing: 'explorer', seen: ['explorer'] }
const listeners = new Set<() => void>()

function load(): Saved {
  try {
    return SavedSchema.parse(
      JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? ''),
    )
  } catch {
    return first
  }
}

let current = load()

function save(next: Saved) {
  current = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // The choice still works until the page closes.
  }
  listeners.forEach((listener) => listener())
}

export const wear = (wearing: CostumeId) => save({ ...current, wearing })
export const resetCostumes = () => save(first)

export const newCostumes = () =>
  earnedCostumes().filter((id) => !current.seen.includes(id))

export function markSeen(ids: CostumeId[]) {
  if (ids.some((id) => !current.seen.includes(id)))
    save({ ...current, seen: [...new Set([...current.seen, ...ids])] })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useCostume() {
  return useSyncExternalStore(subscribe, () => current.wearing)
}
