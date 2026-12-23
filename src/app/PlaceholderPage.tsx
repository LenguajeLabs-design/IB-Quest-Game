import { Link } from 'react-router-dom'
import styles from './App.module.css'

type PlaceholderPageProps = {
  title: string
  icon?: string
}

export function PlaceholderPage({ icon = '🧭', title }: PlaceholderPageProps) {
  return (
    <main className={styles.placeholderPage} id="main-content">
      <section className={styles.placeholderCard}>
        <span className={styles.placeholderIcon} aria-hidden="true">
          {icon}
        </span>
        <p className={styles.placeholderKicker}>The trail continues soon</p>
        <h1>{title}</h1>
        <p>This part of the world will open in the next build.</p>
        <Link to="/">Back to the world map</Link>
      </section>
    </main>
  )
}
