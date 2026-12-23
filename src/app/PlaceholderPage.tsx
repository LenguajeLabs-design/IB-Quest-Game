import { Link } from 'react-router-dom'
import { HomeText, Page, Panda } from '../features/river/parts'
import river from '../features/river/River.module.css'

/** Shown when an address does not match any part of the game. */
export function PlaceholderPage() {
  return (
    <Page>
      <section className={river.playCard}>
        <div className={river.win}>
          <Panda mood="thinking" />
          <h1 className={river.stepHeading}>Trail not found</h1>
          <p>
            This path is not on the map.
            <HomeText text="This path is not on the map." />
          </p>
          <Link className={river.mainButton} to="/">
            Back to the map
            <HomeText text="Back to the map" />
          </Link>
        </div>
      </section>
    </Page>
  )
}
