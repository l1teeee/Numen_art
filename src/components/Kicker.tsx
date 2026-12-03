import type { ReactNode } from 'react'
import styles from './Kicker.module.css'

export default function Kicker({ badge, quiet, children }: { badge: string; quiet?: boolean; children: ReactNode }) {
  return (
    <span className={quiet ? `${styles.kicker} ${styles.quiet}` : styles.kicker}>
      <span className={styles.badge} aria-hidden="true">{badge}</span>
      {children}
    </span>
  )
}
