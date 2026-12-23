import { places } from '../../content/places'
import { riverTopics } from '../../content/river'
import type { TopicId } from '../../content/schemas/river'
import { games } from '../games/gameList'
import { loadStars } from '../games/gameStars'
import { getNextStop, loadProgress } from '../river/progress'

export type Adventure = {
  id: string
  done: boolean
  icon: string
  name: string
  path: string
  /** Opens this topic first, for the stamps earned on Inquiry River. */
  topic?: TopicId
  where: string
}

/** Everything that gives a stamp, in the order we suggest playing it. */
export function getAdventures(): Adventure[] {
  const saved = loadProgress()
  const stars = loadStars()
  const river = riverTopics.map(({ stops, topic }): Adventure => {
    const { completed } = topic.id === 'ocean' ? saved : saved.strays
    return {
      id: topic.id,
      done: completed.length === stops.length,
      icon: topic.icon,
      name: topic.id === 'ocean' ? 'Ocean inquiry' : 'Stray animals inquiry',
      path: '/river',
      topic: topic.id,
      where: 'Inquiry River',
    }
  })
  const trails = places.flatMap(({ id, name, trails: items }) =>
    items.map((trail): Adventure => ({
      id: trail.id,
      done: Boolean(stars[trail.id]),
      icon: trail.icon,
      name: trail.name,
      path: `/places/${id}/${trail.id}`,
      where: name,
    })),
  )
  const story: Adventure = {
    id: 'be-open-minded',
    done: Boolean(stars['be-open-minded']),
    icon: '📖',
    name: 'Be Open-Minded',
    path: '/mission/be-open-minded',
    where: 'Learner Profile Peaks',
  }
  const arcade = games.map(({ icon, id, name }): Adventure => ({
    id,
    done: Boolean(stars[id]),
    icon,
    name,
    path: `/games/${id}`,
    where: 'Games',
  }))
  const challenge: Adventure = {
    id: 'challenge',
    done: saved.challengeBest !== null,
    icon: '👂',
    name: 'What did my teacher mean?',
    path: '/river/challenge',
    where: 'Inquiry River',
  }
  const [ocean, ...otherTopics] = river
  const [firstGame, ...otherGames] = arcade
  return [
    ocean,
    firstGame,
    challenge,
    ...trails,
    story,
    ...otherTopics,
    ...otherGames,
  ].filter((item): item is Adventure => item !== undefined)
}

export type NextAdventure = Pick<Adventure, 'icon' | 'path' | 'topic'> & {
  text: string
  title: string
}

/** What to offer a child who does not know what to play next. */
export function getNextAdventure(): NextAdventure {
  const next = getAdventures().find(({ done }) => !done)
  if (!next)
    return {
      icon: '🏆',
      path: '/games',
      title: 'Panda’s Arcade',
      text: 'You have every stamp! You are ready for the PYPx.',
    }
  if (next.topic) {
    const saved = loadProgress()
    const stop = getNextStop(next.topic === 'ocean' ? saved : saved.strays)
    const content = riverTopics.find(({ topic }) => topic.id === next.topic)
    const goal = content?.stops.find(({ id }) => id === stop.id)?.goal
    return {
      icon: next.icon,
      path: `/river/${stop.id}`,
      title: stop.word,
      text: goal ?? stop.goal,
      topic: next.topic,
    }
  }
  return {
    icon: next.icon,
    path: next.path,
    title: next.name,
    text: next.where,
  }
}
