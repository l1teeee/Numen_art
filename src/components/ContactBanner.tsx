import ImageTrail from './ImageTrail'
import { navTone, NAV_TONE_ACCENT } from './navTone'
import { CONTACT_EMAIL } from './studio'
import styles from './ContactBanner.module.css'

const TRAIL_IMAGES = ['look', 'mimo', 'ria', 'elipse', 'bruk', 'brut', 'geo', 'teller', 'oi', 'adore'].map((name) => `/media/project-${name}-mobile.jpg`)

export default function ContactBanner() {
  return (
    <a className={styles.banner} href={`mailto:${CONTACT_EMAIL}`} {...navTone(NAV_TONE_ACCENT, 'light')}>
      <ImageTrail images={TRAIL_IMAGES} />
      <span className={styles.content}>
        <span className={styles.text}>
          Have an idea that refuses to sit still? <span className={styles.underlined}>Write to us</span> and we will give it an identity and a direction.
        </span>
        <span className={styles.dot} aria-hidden="true">
          <svg viewBox="0 0 14 6" width="14" height="6"><circle cx="2" cy="3" r="1.6" /><circle cx="7" cy="3" r="1.6" /><circle cx="12" cy="3" r="1.6" /></svg>
        </span>
      </span>
    </a>
  )
}
