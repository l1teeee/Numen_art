import Hero from './Hero'
import BlockStack from './BlockStack'
import ContactBanner from './ContactBanner'
import MoreWork from './MoreWork'
import ProjectNames from './ProjectNames'
import ProjectRow from './ProjectRow'
import StudioBlock from './StudioBlock'
import { FEATURED_PROJECTS } from './projects'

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
        <ProjectNames />
        {renderRows(3, 5)}
        <StudioBlock />
        {renderRows(5)}
        <MoreWork />
        <ContactBanner />
      </BlockStack>
    </>
  )
}
