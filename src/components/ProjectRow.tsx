import ProjectMedia from './ProjectMedia'
import Reveal from './Reveal'
import Tag from './Tag'
import WordsIn from './WordsIn'
import { navTone } from './navTone'
import { projectTitle, type Project } from './projects'
import styles from './ProjectRow.module.css'

export default function ProjectRow({ project, layout }: { project: Project; layout: 'wide' | 'half' }) {
  return (
    <article className={`${styles.row} ${layout === 'wide' ? styles.wide : styles.half}`} data-tag-host {...navTone(project.titleColor, 'light')}>
      <a className={styles.mediaLink} href={project.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
        <ProjectMedia project={project} portrait={layout === 'half'} className={styles.media} />
      </a>
      <Reveal className={styles.captionColumn} delay={150}>
        <a className={styles.caption} href={project.url} target="_blank" rel="noopener">
          <Tag label={project.style} action="Visit" color={project.titleColor} />
          <h3 className={styles.title} style={{ color: project.titleColor }}>
            <WordsIn text={projectTitle(project)} />
          </h3>
        </a>
      </Reveal>
    </article>
  )
}
