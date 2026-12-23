import { setMusicEnabled, useMusicEnabled } from './music'

export function MusicButton({ className }: { className?: string | undefined }) {
  const enabled = useMusicEnabled()
  return (
    <button
      aria-label="Music"
      aria-pressed={enabled}
      className={className}
      title={enabled ? 'Turn music off' : 'Turn music on'}
      type="button"
      onClick={() => setMusicEnabled(!enabled)}
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
        viewBox="0 0 24 24"
        width="24"
      >
        <path d="M9 18V5l11-2v13" />
        <circle cx="6.2" cy="18" fill="currentColor" r="2.6" />
        <circle cx="17.2" cy="16" fill="currentColor" r="2.6" />
        {enabled ? null : <path d="M3 3l18 18" stroke="#c0392b" />}
      </svg>
    </button>
  )
}
