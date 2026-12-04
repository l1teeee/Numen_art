import Hero from './Hero'
import BlockStack from './BlockStack'
import ContactBanner from './ContactBanner'
import ProjectNames from './ProjectNames'
import ProjectRow from './ProjectRow'
import Reveal from './Reveal'
import RouteLink from './RouteLink'
import StudioBlock from './StudioBlock'
import WordsIn from './WordsIn'
import { FEATURED_PROJECTS, PROJECTS } from './projects'
import styles from './HomePage.module.css'

const ROW_LAYOUTS = ['wide', 'half'] as const

export default function HomePage() {
  function renderRows(from: number, to?: number) {
    return FEATURED_PROJECTS.slice(from, to).map((project, offset) => (
      <ProjectRow project={project} layout={ROW_LAYOUTS[(from + offset) % ROW_LAYOUTS.length]} key={project.name} />
    ))
  }

  return (
    <>
      <Hero />
      <BlockStack>
        <h2 className="visually-hidden">Featured work</h2>
        {renderRows(0, 3)}
        <Reveal><ProjectNames /></Reveal>
        {renderRows(3, 5)}
        <Reveal variant="curtain"><StudioBlock /></Reveal>
        {renderRows(5)}
        <Reveal className={styles.allWork}>
          <h2 className={styles.allWorkLine}><WordsIn text={`${PROJECTS.length} projects in four styles.`} /></h2>
          <RouteLink className={styles.allWorkLink} to="/work">See all work</RouteLink>
        </Reveal>
        <Reveal variant="curtain"><ContactBanner /></Reveal>
      </BlockStack>
    </>
  )
}
