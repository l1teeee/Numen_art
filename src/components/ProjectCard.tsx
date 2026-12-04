import ProjectMedia from './ProjectMedia'
import Reveal from './Reveal'
import Tag from './Tag'
import WordsIn from './WordsIn'
import { navTone } from './navTone'
import { projectTitle, type Project } from './projects'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-tag-host {...navTone(project.titleColor, 'light')}>
      <a className={styles.card} href={project.url} target="_blank" rel="noopener">
        <ProjectMedia project={project} portrait className={styles.media} />
        <Reveal className={styles.caption} delay={120}>
          <Tag label={project.style} action="Visit" color={project.titleColor} />
          <h3 className={styles.title} style={{ color: project.titleColor }}>
            <WordsIn text={projectTitle(project)} />
          </h3>
        </Reveal>
      </a>
    </article>
  )
}
