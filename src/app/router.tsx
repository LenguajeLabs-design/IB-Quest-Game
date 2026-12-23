import { createHashRouter } from 'react-router-dom'
import { Wardrobe } from '../features/costumes/Wardrobe'
import { Arcade } from '../features/games/Arcade'
import { GameScreen } from '../features/games/GameScreen'
import { HomePage } from '../features/home/HomePage'
import { Journey } from '../features/journey/Journey'
import { MissionGame } from '../features/mission/MissionGame'
import { PlacePage } from '../features/quest/PlacePage'
import { Trail } from '../features/quest/Trail'
import { Challenge } from '../features/river/Challenge'
import { PhotoCredits } from '../features/river/PhotoCredits'
import { RiverMap } from '../features/river/RiverMap'
import { RiverStop } from '../features/river/RiverStop'
import { Words } from '../features/words/Words'
import { App } from './App'
import { OldGameLink } from './OldGameLink'
import { PlaceholderPage } from './PlaceholderPage'

export const routes = [
  {
    element: <App />,
    errorElement: <PlaceholderPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'mission/:missionId', element: <MissionGame /> },
      { path: 'river', element: <RiverMap /> },
      { path: 'river/challenge', element: <Challenge /> },
      { path: 'river/games/:gameId', element: <OldGameLink /> },
      { path: 'river/photo-credits', element: <PhotoCredits /> },
      { path: 'river/:stopId', element: <RiverStop /> },
      { path: 'places/:placeId', element: <PlacePage /> },
      { path: 'places/:placeId/:trailId', element: <Trail /> },
      { path: 'games', element: <Arcade /> },
      { path: 'games/:gameId', element: <GameScreen /> },
      { path: 'words', element: <Words /> },
      { path: 'costumes', element: <Wardrobe /> },
      { path: 'journey', element: <Journey /> },
      { path: '*', element: <PlaceholderPage /> },
    ],
  },
]

export const createRouter = () => createHashRouter(routes)
