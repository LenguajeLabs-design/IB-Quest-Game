import { useCostume } from '../costumes/useCostume'
import { HomeText } from '../river/parts'
import { useHomeLanguage } from '../river/useHomeLanguage'
import styles from './Characters.module.css'
import { characters } from './characters'
import { HeroPicture } from './HeroPicture'
import { setCharacter, useCharacter } from './useCharacter'

export function CharacterPicker() {
  const { character } = useCharacter()
  const costume = useCostume()
  const { language } = useHomeLanguage()
  return (
    <section aria-labelledby="character-title" className={styles.picker}>
      <h2 id="character-title">
        Who do you want to be?
        <HomeText text="Who do you want to be?" />
      </h2>
      <div>
        {characters.map(({ id, names }) => (
          <button
            aria-pressed={id === character}
            key={id}
            type="button"
            onClick={() => setCharacter(id)}
          >
            <HeroPicture alive character={id} costume={costume} />
            <span>
              {id === character ? <span aria-hidden="true">✓ </span> : null}
              {names.en}
              <HomeText home={language && names[language.id]} text={names.en} />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
