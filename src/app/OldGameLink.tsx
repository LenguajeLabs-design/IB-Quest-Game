import { Navigate, useParams } from 'react-router-dom'

/** Games used to live on the river. Old links still work. */
export function OldGameLink() {
  const { gameId } = useParams()
  return <Navigate replace to={`/games/${gameId}`} />
}
