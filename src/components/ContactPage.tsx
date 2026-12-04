import { useState } from 'react'
import ContactLinks from './ContactLinks'
import LoopingMedia from './LoopingMedia'
import StudioLine from './StudioLine'
import styles from './ContactPage.module.css'

// The clips a visitor can switch between; each name needs <clip>.mp4 and <clip>.jpg in public/media.
const PIECES = [
  { name: 'Orbit', clip: 'contact-orbit' },
  { name: 'Weave', clip: 'contact-weave' },
  { name: 'Figure', clip: 'concepts-figure-mobile' },
]

export default function ContactPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const piece = PIECES[activeIndex]

  return (
    <div className={styles.page}>
      <div className={styles.stage} aria-hidden="true">
        <LoopingMedia key={piece.clip} className={styles.piece} poster={piece.clip} video={piece.clip} blur />
      </div>
      <div className={styles.info}>
        <h1 className={styles.heading}><StudioLine as="span" /></h1>
        <ContactLinks />
      </div>
      <div className={styles.picker} role="group" aria-label="Background piece">
        {PIECES.map((candidate, index) => {
          const isActive = index === activeIndex
          return (
            <button
              type="button"
              className={styles.pick}
              key={candidate.name}
              aria-pressed={isActive}
              aria-label={isActive ? undefined : `${index + 1}, ${candidate.name}`}
              onClick={() => setActiveIndex(index)}
            >
              {isActive ? candidate.name : index + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}
