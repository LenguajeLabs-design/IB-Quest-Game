import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCharacter } from '../characters/useCharacter'
import { HomeText } from '../river/parts'
import river from '../river/River.module.css'
import { setTopic } from '../river/useRiver'
import { getNextAdventure } from './adventures'

/** The big button at the end of a win. */
export function NextAdventureButton() {
  const [{ icon, path, title, topic }] = useState(getNextAdventure)
  const { tell } = useCharacter()
  return (
    <Link
      className={river.mainButton}
      to={path}
      onClick={() => topic && setTopic(topic)}
    >
      <span>
        Next adventure: <span aria-hidden="true">{icon} </span>
        {tell(title)}
      </span>
      <HomeText text="Next adventure" />
    </Link>
  )
}
