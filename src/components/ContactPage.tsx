import ContactLinks from './ContactLinks'
import LoopingMedia from './LoopingMedia'
import StudioLine from './StudioLine'
import styles from './ContactPage.module.css'

const ORB_CLIP = 'contact-orbit'

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.stage} aria-hidden="true">
        <LoopingMedia className={styles.piece} poster={ORB_CLIP} video={ORB_CLIP} blur />
      </div>
      <div className={styles.info}>
        <h1 className={styles.heading}><StudioLine as="span" /></h1>
        <ContactLinks />
      </div>
    </div>
  )
}
