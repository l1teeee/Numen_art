import { STUDIO_LINE } from './studio'
import styles from './StudioLine.module.css'

export default function StudioLine({ as: Element = 'p' }: { as?: 'p' | 'span' }) {
  return <Element className={styles.line}>{STUDIO_LINE}</Element>
}
