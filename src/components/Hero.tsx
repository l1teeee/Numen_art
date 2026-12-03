import HeroReel from './HeroReel'
import PageIntro from './PageIntro'
import WordsIn from './WordsIn'
import { STUDIO_LINE } from './studio'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <PageIntro><h1 className={styles.headline}><WordsIn text={STUDIO_LINE} /></h1></PageIntro>
      <HeroReel />
    </section>
  )
}
