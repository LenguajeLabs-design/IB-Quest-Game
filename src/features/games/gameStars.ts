import { z } from 'zod'
import { levels, type Level } from './Game'

const STORAGE_KEY = 'ib-quest:games:v1'
const StarsSchema = z.record(z.string(), z.number().int().min(1).max(3))

/** Level 1 has no number, so stars won before there were levels still count. */
export const starKey = (id: string, level: Level) =>
  level === 1 ? id : `${id}:${level}`

export const gameTotal = (stars: Record<string, number>, id: string) =>
  levels.reduce((sum, level) => sum + (stars[starKey(id, level)] ?? 0), 0)

export const starTotal = (stars: Record<string, number>) =>
  Object.values(stars).reduce((sum, count) => sum + count, 0)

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
export function saveStars(id: string, level: Level, stars: number) {
  const saved = loadStars()
  const key = starKey(id, level)
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...saved, [key]: Math.max(stars, saved[key] ?? 0) }),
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
