import styles from './IntroFlash.module.css'

export default function IntroFlash({ leaving }: { leaving: boolean }) {
  return (
    <div className={styles.intro} data-leaving={leaving || undefined} aria-hidden="true">
      <span className={styles.blink} />
    </div>
  )
}
