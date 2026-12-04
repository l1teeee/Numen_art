import { Fragment, useState } from 'react'
import BlockStack from './BlockStack'
import ContactBanner from './ContactBanner'
import PageIntro from './PageIntro'
import ProjectCard from './ProjectCard'
import ProjectRow from './ProjectRow'
import Reveal from './Reveal'
import StudioLine from './StudioLine'
import { PROJECTS, STYLE_GROUPS, type Project, type StyleGroup } from './projects'
import styles from './WorkPage.module.css'

const GROUP_SIZE = 3
const STYLE_COUNTS = STYLE_GROUPS.map((group) => PROJECTS.filter((project) => project.style === group).length)
const STYLE_SEPARATORS = [', ', ', ', ' and ', '.']

// Each group reads as one wide row followed by a pair of cards.
function inGroups(projects: Project[]): Project[][] {
  const groups: Project[][] = []
  for (let start = 0; start < projects.length; start += GROUP_SIZE) groups.push(projects.slice(start, start + GROUP_SIZE))
  return groups
}

export default function WorkPage() {
  const [style, setStyle] = useState<StyleGroup | null>(null)
  const projects = style ? PROJECTS.filter((project) => project.style === style) : PROJECTS

  return (
    <>
      <PageIntro tall>
        <StudioLine />
        <h1 className={styles.statement} data-filtered={style ? '' : undefined}>
          Our work comes in four styles:{' '}
          {STYLE_GROUPS.map((group, index) => (
            <Fragment key={group}>
              <button type="button" className={styles.filter} aria-pressed={style === group} onClick={() => setStyle(style === group ? null : group)}>
                {group.toLowerCase()}
                <span className={styles.count}>
                  {STYLE_COUNTS[index]}
                  <span className="visually-hidden"> projects</span>
                </span>
              </button>
              {STYLE_SEPARATORS[index]}
            </Fragment>
          ))}
        </h1>
      </PageIntro>
      <BlockStack flush>
        <h2 className="visually-hidden">Projects</h2>
        {inGroups(projects).map(([lead, ...pair], index) => (
          <Fragment key={lead.name}>
            <ProjectRow project={lead} layout="wide" />
            {pair.length > 0 && (
              <div className={`${styles.pair} ${index % 2 === 0 ? styles.firstLow : styles.secondLow}`}>
                {pair.map((project) => (
                  <ProjectCard project={project} key={project.name} />
                ))}
              </div>
            )}
          </Fragment>
        ))}
        <Reveal variant="curtain"><ContactBanner /></Reveal>
      </BlockStack>
    </>
  )
}
