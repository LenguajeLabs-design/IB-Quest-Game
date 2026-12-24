import { SpeakerIcon } from '../river/icons'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { places } from '../../content/places'
import { riverContent } from '../../content/river'
import { MusicButton } from '../../lib/MusicButton'
import { speak } from '../../lib/speech'
import { HeroPicture } from '../characters/HeroPicture'
import { useCharacter } from '../characters/useCharacter'
import { useCostume } from '../costumes/useCostume'
import { allStars } from '../games/allStars'
import { loadStars, starTotal } from '../games/gameStars'
import { getNextAdventure } from '../journey/adventures'
import { artUrl, type Art } from '../river/artUrl'
import { HomeText, LanguagePicker } from '../river/parts'
import { useRiverProgress } from '../river/progress'
import { setTopic } from '../river/useRiver'
import styles from './Home.module.css'

type Destination = {
  art: Art
  done: number
  icon: string
  name: string
  path: string
  text: string
  total: number
}

export function HomePage() {
  const costume = useCostume()
  const { tell } = useCharacter()
  const { progress } = useRiverProgress()
  const [stars] = useState(loadStars)
  const [next] = useState(getNextAdventure)

  const destinations: Destination[] = [
    {
      art: 'river',
      icon: '🌊',
      name: 'Inquiry River',
      path: '/river',
      text: 'Learn the words your teacher will say.',
      done: progress.completed.length,
      total: riverContent.stops.length,
    },
    ...places.map(({ icon, id, intro, name, trails }) => {
      const ids = trails.map((trail) => trail.id)
      if (id === 'peaks') ids.push('be-open-minded')
      return {
        art: id,
        icon,
        name,
        path: `/places/${id}`,
        text: intro,
        done: ids.filter((item) => stars[item]).length,
        total: ids.length,
      }
    }),
  ]

  return (
    <main className={styles.home} id="main-content" tabIndex={-1}>
      <h1 className="sr-only">Where will your curiosity lead?</h1>
      <div className={styles.map}>
        <picture className={styles.art} aria-hidden="true">
          <source
            media="(max-width: 900px)"
            srcSet={`${import.meta.env.BASE_URL}art/quest-world-1024.jpg`}
          />
          <img
            alt=""
            fetchPriority="high"
            src={`${import.meta.env.BASE_URL}art/quest-world.jpg`}
          />
        </picture>

        <header className={styles.header}>
          <Link className={styles.explorer} to="/costumes">
            <HeroPicture alive costume={costume} />
            <span className="sr-only">
              {tell('Panda’s costumes. Change your character.')}
            </span>
            <strong aria-label={`${starTotal(stars)} of ${allStars} stars`}>
              ★ {starTotal(stars)}
            </strong>
            <span aria-hidden="true" className={styles.change}>
              Change
            </span>
          </Link>
          <p className={styles.logo}>
            IB <span>Quest</span>
          </p>
          <div className={styles.controls}>
            <LanguagePicker />
            <MusicButton className={styles.round} />
          </div>
        </header>

        <section className={styles.next} aria-labelledby="next-title">
          <span aria-hidden="true" className={styles.nextIcon}>
            {next.icon}
          </span>
          <div>
            <p>
              Your next adventure
              <HomeText text="Your next adventure" />
            </p>
            <h2 id="next-title">{tell(next.title)}</h2>
            <p>
              {tell(next.text)}
              <HomeText text={next.text} />
            </p>
          </div>
          <button
            aria-label="Hear your next adventure"
            className={styles.round}
            type="button"
            onClick={() =>
              speak(tell(`Your next adventure is ${next.title}. ${next.text}`))
            }
          >
            <SpeakerIcon />
          </button>
          <Link
            to={next.path}
            onClick={() => next.topic && setTopic(next.topic)}
          >
            Let’s go! <span aria-hidden="true">›</span>
            <HomeText text="Let’s go!" />
          </Link>
        </section>

        <nav className={styles.places} aria-labelledby="map-title">
          <h2 className="sr-only" id="map-title">
            Learning regions
          </h2>
          {destinations.map(({ art, done, icon, name, path, text, total }) => (
            <Link className={styles[art]} key={art} to={path}>
              <img alt="" src={artUrl(art)} />
              <span className={styles.placeName}>
                <span aria-hidden="true">{icon} </span>
                {name}
                <HomeText text={name} />
              </span>
              <span className={styles.placeText}>
                {text}
                <HomeText text={text} />
              </span>
              <span
                aria-label={`${done} of ${total} done`}
                className={styles.dots}
                role="img"
              >
                {Array.from({ length: total }, (_, index) => (
                  <span
                    className={index < done ? styles.dotDone : ''}
                    key={index}
                  />
                ))}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  )
}
