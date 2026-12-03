import type { CSSProperties } from 'react'
import { getProjectByName } from './projects'
import styles from './ProjectNames.module.css'

// Projects from projects.ts that have no row of their own; each slot swaps between two of them.
const NAME_PAIRS = [
  ['LOYAL', 'hoon'], ['Memoria', 'look'], ['BRUK', 'XIT'], ['teller', 'mimo'], ['elipse', 'rantt'],
].map(([first, second]) => [getProjectByName(first), getProjectByName(second)] as const)
const SLOT_STAGGER_MS = 400

export default function ProjectNames() {
  return (
    <section aria-labelledby="project-names-heading">
      <h2 id="project-names-heading" className="visually-hidden">Selected projects</h2>
      <ul className={styles.slots}>
        {NAME_PAIRS.map(([first, second], index) => (
          <li className={styles.slot} key={first.name} style={{ '--delay': `${index * SLOT_STAGGER_MS}ms` } as CSSProperties}>
            <span className={styles.name} style={{ color: first.titleColor }}>{first.name}</span>
            <span className={`${styles.name} ${styles.alternate}`} style={{ color: second.titleColor }}>{second.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
