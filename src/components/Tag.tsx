import type { CSSProperties } from 'react'
import styles from './Tag.module.css'

export default function Tag({ label, action, color }: { label: string; action: string; color?: string }) {
  return (
    <span className={styles.tag} style={color ? ({ '--tag-color': color } as CSSProperties) : undefined}>
      <span className={styles.action}>{action}</span>
      <span className={styles.label}>{label}</span>
    </span>
  )
}
