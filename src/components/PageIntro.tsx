import type { ReactNode } from 'react'
import styles from './PageIntro.module.css'

export default function PageIntro({ tall, children }: { tall?: boolean; children: ReactNode }) {
  return (
    <div className={tall ? `${styles.intro} ${styles.tall}` : styles.intro}>
      <div className={styles.sticky}>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}
