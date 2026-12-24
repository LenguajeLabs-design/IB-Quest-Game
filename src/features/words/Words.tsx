import { useState } from 'react'
import { Link } from 'react-router-dom'
import { speak } from '../../lib/speech'
import { HomeText, Page, PandaHeader } from '../river/parts'
import { Photo } from '../river/Photo'
import { useHomeLanguage } from '../river/useHomeLanguage'
import styles from './Words.module.css'
import { collectedWords, wordSets, wordTotal } from './wordSets'

/** Every word in the game. Finished places turn their cards gold. */
export function Words() {
  const [collected] = useState(collectedWords)
  const [openId, setOpenId] = useState(wordSets[0]?.id)
  const { language, translate } = useHomeLanguage()
  const set = wordSets.find(({ id }) => id === openId)
  if (!set) return null
  const count = (words: { id: string }[]) =>
    words.filter(({ id }) => collected.has(id)).length

  function hear(word: string, meaning: string) {
    speak(`${word}. ${meaning}`)
  }

  return (
    <Page wide>
      <PandaHeader
        happy={collected.size === wordTotal}
        text="Collect every word. Tap one to hear it."
        title="My Words"
      >
        <p className={styles.total}>
          💬 {collected.size} / {wordTotal}
        </p>
      </PandaHeader>
      <div className={styles.sets} role="group" aria-label="Choose your words">
        {wordSets.map(({ icon, id, words, wordsName }) => (
          <button
            aria-pressed={id === openId}
            key={id}
            type="button"
            onClick={() => setOpenId(id)}
          >
            <span aria-hidden="true">{icon}</span>
            <strong>
              {wordsName}
              <HomeText text={wordsName} />
            </strong>
            <small>
              {count(words)} / {words.length}
            </small>
          </button>
        ))}
      </div>
      <ul className={styles.words}>
        {set.words.map(({ icon, id, meaning, word, photo }) => {
          const mine = collected.has(id)
          const home = translate(word)
          return (
            <li className={mine ? styles.mine : ''} key={id}>
              <button type="button" onClick={() => hear(word, meaning)}>
                {photo ? (
                  <Photo className={styles.photo} decorative id={photo} />
                ) : (
                  <span aria-hidden="true">{icon}</span>
                )}
                <strong>
                  {word}
                  <HomeText text={word} />
                </strong>
                <span>
                  {meaning}
                  <HomeText text={meaning} />
                </span>
                {mine ? <span className="sr-only">Collected</span> : null}
              </button>
              {language && home ? (
                <button
                  aria-label={`Hear ${word} (${language.name})`}
                  className={styles.homeVoice}
                  type="button"
                  onClick={() => speak(home, language.voice)}
                >
                  {language.short}
                </button>
              ) : null}
            </li>
          )
        })}
      </ul>
      {count(set.words) < set.words.length ? (
        <Link className={styles.play} to={set.path}>
          Play to collect
          <HomeText text="Play to collect" />
        </Link>
      ) : null}
    </Page>
  )
}
