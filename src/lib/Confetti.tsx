import styles from './Confetti.module.css'

const colors = ['#ffd43d', '#ff8a5c', '#5cc9f5', '#7ddb8a', '#c79bff']

/** Paper falling behind a win. It is hidden when motion should be reduced. */
export function Confetti() {
  return (
    <div aria-hidden="true" className={styles.confetti}>
      {Array.from({ length: 44 }, (_, index) => (
        <span
          key={index}
          style={{
            // Steps that do not line up, so the paper looks scattered.
            left: `${(index * 37) % 100}%`,
            background: colors[index % colors.length],
            animationDelay: `${(index * 0.17) % 1.3}s`,
            animationDuration: `${2.2 + ((index * 0.31) % 1.6)}s`,
          }}
        />
      ))}
    </div>
  )
}
