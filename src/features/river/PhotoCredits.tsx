import { photoLicence, photos, type PhotoId } from '../../content/data/photos'
import { Page, TopBar } from './parts'
import { Photo } from './Photo'
import styles from './River.module.css'

export function PhotoCredits() {
  return (
    <Page>
      <TopBar back="/journey" backLabel="My Journey" title="Photo credits" />
      <section className={styles.playCard}>
        <h1>Thank you, photographers</h1>
        <p className={styles.instruction}>
          These photos are shared under the{' '}
          <a href={photoLicence.url}>{photoLicence.name}</a> licence. We cropped
          and resized them.
        </p>
        <ul className={styles.credits}>
          {(Object.keys(photos) as PhotoId[]).map((id) => (
            <li key={id}>
              <Photo id={id} />
              <a href={photos[id].source}>{photos[id].title}</a>
              <span>by {photos[id].author}</span>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}
