import type { ReactNode } from 'react'
import styles from './BlockStack.module.css'

export default function BlockStack({ flush, children }: { flush?: boolean; children: ReactNode }) {
  return <div className={flush ? `${styles.stack} ${styles.flush}` : styles.stack}>{children}</div>
}
