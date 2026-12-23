import { z } from 'zod'

const STORAGE_KEY = 'ib-quest:games:v1'
const StarsSchema = z.record(z.string(), z.number().int().min(1).max(3))

export function loadStars(): Record<string, number> {
  try {
    return StarsSchema.parse(
      JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}'),
    )
  } catch {
    return {}
  }
}

/** Keeps the best result for each game. */
export function saveStars(id: string, stars: number) {
  const saved = loadStars()
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...saved, [id]: Math.max(stars, saved[id] ?? 0) }),
    )
  } catch {
    // Private browsing can block storage. The games still work without it.
  }
}

export function clearStars() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing was saved.
  }
}
