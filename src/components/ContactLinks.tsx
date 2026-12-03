import Kicker from './Kicker'
import { CONTACT_EMAIL, DELTA_NUMEN_URL, INSTAGRAM_URL } from './studio'
import styles from './ContactLinks.module.css'

export default function ContactLinks() {
  return (
    <div className={styles.contact}>
      <a className={styles.email} href={`mailto:${CONTACT_EMAIL}`}>
        <Kicker badge="@" quiet>Email</Kicker>
        <span className={styles.address}>{CONTACT_EMAIL}</span>
      </a>
      <ul className={styles.links}>
        <li><a className={styles.link} href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram</a></li>
        <li><a className={styles.link} href={DELTA_NUMEN_URL} target="_blank" rel="noopener">Delta Numen</a></li>
      </ul>
    </div>
  )
}
