import BiomorphicMark from './BiomorphicMark'
import ContactLinks from './ContactLinks'
import Kicker from './Kicker'
import NumenMark from './NumenMark'
import StudioClock from './StudioClock'
import { DELTA_NUMEN_URL } from './studio'
import styles from './SiteFooter.module.css'

// The footer lies under the page until the very end, so focus landing in it has to bring the page there.
function revealFooter() {
  window.scrollTo({ top: document.documentElement.scrollHeight })
}

export default function SiteFooter() {
  return (
    <footer className={styles.footer} onFocus={revealFooter}>
      <div className={styles.content}>
        <div className={styles.columns}>
          <ContactLinks />
          <p className={styles.place}>
            <Kicker badge="SV"><strong className={styles.placeName}>Studio</strong></Kicker>
            <span>El Salvador</span>
            <StudioClock />
          </p>
        </div>
        <a className={styles.family} href={DELTA_NUMEN_URL} target="_blank" rel="noopener" aria-label="Delta Numen">
          <span className={styles.seal}>
            <BiomorphicMark className={styles.mark} />
          </span>
          <span className={`${styles.seal} ${styles.sealSolid}`}>
            <NumenMark className={styles.mark} />
          </span>
        </a>
      </div>
    </footer>
  )
}
