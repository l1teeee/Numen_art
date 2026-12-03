import ProjectMedia from './ProjectMedia'
import Tag from './Tag'
import WordsIn from './WordsIn'
import { projectTitle, type Project } from './projects'
import styles from './ProjectRow.module.css'

export default function ProjectRow({ project, layout }: { project: Project; layout: 'wide' | 'half' }) {
  return (
    <article className={`${styles.row} ${layout === 'wide' ? styles.wide : styles.half}`} data-tag-host>
      <a className={styles.mediaLink} href={project.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
        <ProjectMedia project={project} portrait={layout === 'half'} className={styles.media} />
      </a>
      <div className={styles.captionColumn}>
        <a className={styles.caption} href={project.url} target="_blank" rel="noopener">
          <Tag label={project.style} action="Visit" />
          <h3 className={styles.title} style={{ color: project.titleColor }}>
            <WordsIn text={projectTitle(project)} />
          </h3>
        </a>
      </div>
    </article>
  )
}
