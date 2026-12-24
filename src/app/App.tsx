import { unlockVoice } from '../lib/speech'
import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { HomeText } from '../features/river/parts'
import { setMusicAllowed, unlockMusic } from '../lib/music'
import styles from './App.module.css'

const navigationItems = [
  { label: 'Home', icon: '🏠', to: '/' },
  { label: 'Games', icon: '🎮', to: '/games' },
  { label: 'My Words', icon: '💬', to: '/words' },
  { label: 'Costumes', icon: '👒', to: '/costumes' },
  { label: 'My Journey', icon: '🗺️', to: '/journey' },
] as const

function BottomNavigation() {
  return (
    <nav className={styles.bottomNav} aria-label="Quest navigation">
      {navigationItems.map(({ icon, label, to }) => (
        <NavLink
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
          }
          end={to === '/'}
          key={to}
          to={to}
        >
          <span className={styles.navIcon} aria-hidden="true">
            {icon}
          </span>
          <span className={styles.navLabel}>
            {label}
            <HomeText text={label} />
          </span>
        </NavLink>
      ))}
    </nav>
  )
}

/** Pages inside an activity use the whole screen, without the bottom menu. */
const isPlaying = (path: string) =>
  /^\/(mission|river|games|places\/[^/]+)\/[^/]+/.test(path)

export function App() {
  const { pathname } = useLocation()

  useEffect(() => setMusicAllowed(true), [])
  useEffect(() => {
    // Braces matter: some browsers return a promise, which is not a cleanup.
    window.scrollTo?.({ top: 0 })
  }, [pathname])

  useEffect(() => {
    const unlock = () => {
      unlockMusic()
      unlockVoice()
    }
    document.addEventListener('click', unlock)
    return () => document.removeEventListener('click', unlock)
  }, [])

  return (
    <div className={styles.shell}>
      <a
        className={styles.skipLink}
        href="#main-content"
        onClick={(event) => {
          // The address after # is the page, so move the focus by hand.
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>
      <Outlet />
      {isPlaying(pathname) ? null : <BottomNavigation />}
    </div>
  )
}
