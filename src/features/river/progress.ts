import { useCallback, useState } from 'react'
import { z } from 'zod'
import { riverContent } from '../../content/river'
import { useRiver } from './useRiver'

const STORAGE_KEY = 'ib-quest:river:v1'
const LAST_STEP = 3

const TopicProgressSchema = z.object({
  completed: z.array(z.string()),
  steps: z.record(z.string(), z.number().int().min(0).max(LAST_STEP)),
})

// The first topic keeps its own fields, so older saves still work.
const ProgressSchema = TopicProgressSchema.extend({
  strays: TopicProgressSchema.default({ completed: [], steps: {} }),
  // Most words understood first time. Older saves do not have this.
  challengeBest: z.number().int().min(0).nullable().default(null),
})

type SavedProgress = z.infer<typeof ProgressSchema>
type TopicProgress = z.infer<typeof TopicProgressSchema>
export type RiverProgress = TopicProgress & Pick<SavedProgress, 'challengeBest'>

const emptyProgress: SavedProgress = {
  completed: [],
  steps: {},
  strays: { completed: [], steps: {} },
  challengeBest: null,
}

export function loadProgress(): SavedProgress {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return emptyProgress
    const progress = ProgressSchema.parse(JSON.parse(saved))
    const known = new Set<string>(riverContent.stops.map(({ id }) => id))
    const tidy = (completed: string[]) =>
      [...new Set(completed)].filter((id) => known.has(id))
    return {
      ...progress,
      completed: tidy(progress.completed),
      strays: {
        ...progress.strays,
        completed: tidy(progress.strays.completed),
      },
    }
  } catch {
    return emptyProgress
  }
}

function saveProgress(progress: SavedProgress) {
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
  const { id: topicId } = useRiver().topic
  const [saved, setSaved] = useState(loadProgress)

  const update = useCallback((next: SavedProgress) => {
    saveProgress(next)
    setSaved(next)
  }, [])

  const goToStep = useCallback(
    (stopId: string, step: number) => {
      const all = loadProgress()
      const current = topicId === 'ocean' ? all : all[topicId]
      const finished = step >= LAST_STEP
      const next: TopicProgress = {
        completed:
          finished && !current.completed.includes(stopId)
            ? [...current.completed, stopId]
            : current.completed,
        // A finished stop starts from the beginning when it is replayed.
        steps: { ...current.steps, [stopId]: finished ? 0 : step },
      }
      update(
        topicId === 'ocean' ? { ...all, ...next } : { ...all, [topicId]: next },
      )
    },
    [topicId, update],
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

  const { completed, steps } = topicId === 'ocean' ? saved : saved[topicId]
  const progress: RiverProgress = {
    completed,
    steps,
    challengeBest: saved.challengeBest,
  }

  return { progress, goToStep, saveChallenge, reset }
}
