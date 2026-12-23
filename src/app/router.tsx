import { createHashRouter } from 'react-router-dom'
import { Wardrobe } from '../features/costumes/Wardrobe'
import { GameScreen } from '../features/games/GameScreen'
import { MissionGame } from '../features/mission/MissionGame'
import { Challenge } from '../features/river/Challenge'
import { PhotoCredits } from '../features/river/PhotoCredits'
import { RiverMap } from '../features/river/RiverMap'
import { RiverStop } from '../features/river/RiverStop'
import { App, HomePage } from './App'
import { PlaceholderPage } from './PlaceholderPage'

export const router = createHashRouter([
  {
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'mission/:missionId', element: <MissionGame /> },
      { path: 'river', element: <RiverMap /> },
      { path: 'river/challenge', element: <Challenge /> },
      { path: 'river/games/:gameId', element: <GameScreen /> },
      { path: 'river/photo-credits', element: <PhotoCredits /> },
      { path: 'river/:stopId', element: <RiverStop /> },
      {
        path: 'words',
        element: <PlaceholderPage icon="💬" title="My Words" />,
      },
      { path: 'costumes', element: <Wardrobe /> },
      {
        path: 'journey',
        element: <PlaceholderPage icon="🗺️" title="My Journey" />,
      },
      { path: '*', element: <PlaceholderPage title="Trail not found" /> },
    ],
  },
])
