import { useSyncExternalStore } from 'react'
import { riverContent, riverTopics } from '../../content/river'
import type { TopicId } from '../../content/schemas/river'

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

/** The content for the topic that Panda is inquiring into. */
export function useRiver() {
  return useSyncExternalStore(subscribe, () => current)
}
