import { useEffect, useRef } from 'react'
import ProjectMedia from './ProjectMedia'
import Tag from './Tag'
import { addDragScroll } from './dragScroll'
import { MORE_PROJECTS } from './projects'
import styles from './MoreWork.module.css'

export default function MoreWork() {
  const trackRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    return addDragScroll(track)
  }, [])

  return (
    <section aria-labelledby="more-work-heading">
      <h2 id="more-work-heading" className="visually-hidden">More work</h2>
      <ul className={styles.track} ref={trackRef}>
        {MORE_PROJECTS.map((project) => {
          return (
            <li className={styles.item} key={project.name}>
              <a className={styles.card} href={project.url} target="_blank" rel="noopener" data-tag-host>
                <Tag label={`No. ${project.index}`} action="Visit" />
                <ProjectMedia project={project} portrait className={styles.media} />
                <span className={styles.text}>
                  <strong className={styles.name} style={{ color: project.titleColor }}>{project.name}</strong>
                  <span className={styles.style}>{project.style}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
