import { useMemo } from 'react'
import type { CostumeId } from '../costumes/costumes'
import { useCostume } from '../costumes/useCostume'
import type { CharacterId } from './characters'
import { useCharacter } from './useCharacter'

/** Who is in a picture, and what they wear. */
export type Look = { character: CharacterId; costume: CostumeId }

export function useLook(): Look {
  const { character } = useCharacter()
  const costume = useCostume()
  return useMemo(() => ({ character, costume }), [character, costume])
}
