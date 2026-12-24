import { riverTopics } from '../../content/river'
import { useCharacter } from '../characters/useCharacter'
import { HomeText } from './parts'
import { Photo } from './Photo'
import styles from './River.module.css'
import { setTopic, useRiver } from './useRiver'

export function TopicPicker() {
  const current = useRiver()
  const { tell } = useCharacter()
  return (
    <section className={styles.topics} aria-labelledby="topic-title">
      <h2 id="topic-title">
        {tell('Choose Panda’s topic')}
        <HomeText text="Choose Panda’s topic" />
      </h2>
      <div>
        {riverTopics.map(({ centralIdea, topic }) => (
          <button
            aria-pressed={topic.id === current.topic.id}
            key={topic.id}
            type="button"
            onClick={() => setTopic(topic.id)}
          >
            <Photo decorative id={topic.photo} />
            <span>
              <strong>
                {topic.icon} {topic.name}
                <HomeText text={topic.name} />
              </strong>
              {centralIdea}
              <HomeText text={centralIdea} />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
