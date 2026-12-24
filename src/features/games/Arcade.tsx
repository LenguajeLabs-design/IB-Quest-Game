import { useState } from 'react'
import { Page, PandaHeader } from '../river/parts'
import { GameList } from './GameList'
import { loadStars } from './gameStars'

export function Arcade() {
  const [stars] = useState(loadStars)
  return (
    <Page candy wide>
      <PandaHeader
        text="Four games. Three levels each. Win stars and new costumes!"
        title="Panda’s Arcade"
      />
      <GameList stars={stars} />
    </Page>
  )
}
