import ImageTrail from './ImageTrail'
import RouteLink from './RouteLink'
import WordsIn from './WordsIn'
import { navTone, NAV_TONE_GREY } from './navTone'
import styles from './StudioBlock.module.css'

const TRAIL_IMAGES = ['cosmos_1076358504', 'cosmos_837082021', 'cosmos_230731540', 'cosmos_1265164716', 'cosmos_73828605', 'cosmos_1014508099', 'cosmos_603019706', 'cosmos_494742481'].map((name) => `/media/${name}.webp`)
const STATEMENT = 'We take an idea, give it an identity and a direction, and build the web experience it was meant to become.'

export default function StudioBlock() {
  return (
    <section aria-labelledby="studio-heading" {...navTone(NAV_TONE_GREY, 'dark')}>
      <RouteLink className={styles.block} to="/about">
        <ImageTrail images={TRAIL_IMAGES} />
        <div className={styles.content}>
          <h2 id="studio-heading" className={styles.statement}><WordsIn text={STATEMENT} /></h2>
          <span className={styles.more}>About us</span>
        </div>
      </RouteLink>
    </section>
  )
}
