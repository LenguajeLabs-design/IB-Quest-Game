import { useCallback, useState } from 'react'
import { z } from 'zod'
import { riverContent } from '../../content/river'

const STORAGE_KEY = 'ib-quest:river:v1'
const LAST_STEP = 3

const ProgressSchema = z.object({
  completed: z.array(z.string()),
  steps: z.record(z.string(), z.number().int().min(0).max(LAST_STEP)),
  // Most words understood first time. Older saves do not have this.
  challengeBest: z.number().int().min(0).nullable().default(null),
})

export type RiverProgress = z.infer<typeof ProgressSchema>

const emptyProgress: RiverProgress = {
  completed: [],
  steps: {},
  challengeBest: null,
}

function loadProgress(): RiverProgress {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return emptyProgress
    const progress = ProgressSchema.parse(JSON.parse(saved))
    const known = new Set<string>(riverContent.stops.map(({ id }) => id))
    return {
      ...progress,
      completed: [...new Set(progress.completed)].filter((id) => known.has(id)),
    }
  } catch {
    return emptyProgress
  }
}

function saveProgress(progress: RiverProgress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Private browsing can block storage. The stop still works without it.
  }
}

export function getNextStop(progress: Pick<RiverProgress, 'completed'>) {
  const next =
    riverContent.stops.find(({ id }) => !progress.completed.includes(id)) ??
    riverContent.stops[0]
  if (!next) throw new Error('Inquiry River has no stops.')
  return next
}

export function useRiverProgress() {
  const [progress, setProgress] = useState(loadProgress)

  const update = useCallback((next: RiverProgress) => {
    saveProgress(next)
    setProgress(next)
  }, [])

  const goToStep = useCallback(
    (stopId: string, step: number) => {
      const current = loadProgress()
      const finished = step >= LAST_STEP
      update({
        ...current,
        completed:
          finished && !current.completed.includes(stopId)
            ? [...current.completed, stopId]
            : current.completed,
        // A finished stop starts from the beginning when it is replayed.
        steps: { ...current.steps, [stopId]: finished ? 0 : step },
      })
    },
    [update],
  )

  const saveChallenge = useCallback(
    (score: number) => {
      const current = loadProgress()
      update({
        ...current,
        challengeBest: Math.max(score, current.challengeBest ?? 0),
      })
    },
    [update],
  )

  const reset = useCallback(() => update(emptyProgress), [update])

  return { progress, goToStep, saveChallenge, reset }
}
