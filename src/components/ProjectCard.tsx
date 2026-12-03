import ProjectMedia from './ProjectMedia'
import Tag from './Tag'
import WordsIn from './WordsIn'
import { projectTitle, type Project } from './projects'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-tag-host>
      <a className={styles.card} href={project.url} target="_blank" rel="noopener">
        <ProjectMedia project={project} portrait className={styles.media} />
        <div className={styles.caption}>
          <Tag label={project.style} action="Visit" />
          <h3 className={styles.title} style={{ color: project.titleColor }}>
            <WordsIn text={projectTitle(project)} />
          </h3>
        </div>
      </a>
    </article>
  )
}
