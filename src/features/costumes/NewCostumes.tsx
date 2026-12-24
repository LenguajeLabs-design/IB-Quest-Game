import { useEffect, useState } from 'react'
import { HomeText } from '../river/parts'
import { costumes, type CostumeId } from './costumes'
import styles from './Costumes.module.css'
import { HeroPicture } from '../characters/HeroPicture'
import { useCharacter } from '../characters/useCharacter'
import { markSeen, newCostumes, useCostume, wear } from './useCostume'

export function WearButton({ id }: { id: CostumeId }) {
  const wearing = useCostume() === id
  const label = wearing ? 'Wearing it' : 'Wear it'
  return (
    <button
      aria-pressed={wearing}
      className={styles.wear}
      type="button"
      onClick={() => wear(id)}
    >
      <span>
        {wearing ? <span aria-hidden="true">✓ </span> : null}
        {label}
      </span>
      <HomeText text={label} />
    </button>
  )
}

/** Celebrates costumes that were earned just now. */
export function NewCostumes() {
  const [earned] = useState(newCostumes)
  const { tell } = useCharacter()
  useEffect(() => markSeen(earned), [earned])

  return costumes
    .filter(({ id }) => earned.includes(id))
    .map(({ id, name }) => (
      <div className={styles.newCostume} key={id}>
        <HeroPicture costume={id} />
        <div>
          <small>
            New costume!
            <HomeText text="New costume!" />
          </small>
          <strong>
            {tell(name)}
            <HomeText text={name} />
          </strong>
        </div>
        <WearButton id={id} />
      </div>
    ))
}
