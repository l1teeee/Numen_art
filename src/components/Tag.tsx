import styles from './Tag.module.css'

export default function Tag({ label, action }: { label: string; action: string }) {
  return (
    <span className={styles.tag}>
      <span className={styles.action}>{action}</span>
      <span className={styles.label}>{label}</span>
    </span>
  )
}
