import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../app/PlaceholderPage'
import { places } from '../../content/places'
import { Stars } from '../games/GameList'
import { loadStars } from '../games/gameStars'
import { HomeText, Page, PandaHeader } from '../river/parts'
import styles from './Quest.module.css'

/** Learner Profile Peaks, the ATL Skills Lab or the Concept Compass. */
export function PlacePage() {
  const { placeId } = useParams()
  const [stars] = useState(loadStars)
  const place = places.find(({ id }) => id === placeId)
  if (!place) return <PlaceholderPage />

  const cards = place.trails.map(({ icon, id, name, words }) => ({
    id,
    icon,
    name,
    path: `/places/${place.id}/${id}`,
    text: place.goal,
    words: words.map(({ word }) => word).join(' · '),
  }))
  if (place.id === 'peaks')
    cards.push({
      id: 'be-open-minded',
      icon: '📖',
      name: 'Be Open-Minded',
      path: '/mission/be-open-minded',
      text: 'Help two classmates listen to each other.',
      words: 'Story',
    })
  const next = cards.find(({ id }) => !stars[id])

  return (
    <Page art={place.id} wide>
      <PandaHeader happy={!next} text={place.intro} title={place.name} />
      <ul className={styles.trails}>
        {cards.map((card) => {
          const action = stars[card.id]
            ? 'Play again'
            : card.id === next?.id
              ? 'Start here'
              : 'Play'
          return (
            <li key={card.id}>
              <Link
                className={card.id === next?.id ? styles.next : ''}
                to={card.path}
              >
                <span aria-hidden="true" className={styles.trailIcon}>
                  {card.icon}
                </span>
                <strong>
                  {card.name}
                  <HomeText text={card.name} />
                </strong>
                <span>
                  {card.text}
                  <HomeText text={card.text} />
                </span>
                <small>{card.words}</small>
                <span className={styles.trailEnd}>
                  <em>
                    {action}
                    <HomeText text={action} />
                  </em>
                  <Stars count={stars[card.id] ?? 0} />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Page>
  )
}
