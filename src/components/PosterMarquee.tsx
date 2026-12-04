import { PROJECTS } from './projects'
import styles from './PosterMarquee.module.css'

// Every other project with a phone capture, so the band shows a spread of styles without loading all of them.
const POSTERS = PROJECTS.filter((project) => project.mobileMedia !== undefined).filter((_, index) => index % 2 === 0)

export default function PosterMarquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {[...POSTERS, ...POSTERS].map((project, index) => (
          <img className={styles.poster} key={index} src={`/media/${project.mobileMedia}.jpg`} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  )
}
