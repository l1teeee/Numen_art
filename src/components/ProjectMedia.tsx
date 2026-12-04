import LoopingMedia from './LoopingMedia'
import PaSprig from './PaSprig'
import Reveal from './Reveal'
import type { Project } from './projects'
import styles from './ProjectMedia.module.css'

export default function ProjectMedia({ project, portrait, className }: { project: Project; portrait?: boolean; className?: string }) {
  const portraitMedia = portrait ? project.mobileMedia : undefined
  return (
    <Reveal as="span" className={styles.frame}>
      <LoopingMedia className={className} poster={portraitMedia ?? project.media} video={portraitMedia !== undefined ? project.mobileVideo : project.video} />
      {project.artwork === 'pa-sprig' && (
        <span className={styles.artwork}>
          <PaSprig />
        </span>
      )}
    </Reveal>
  )
}
