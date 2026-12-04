import ContactBanner from './ContactBanner'
import LoopingMedia from './LoopingMedia'
import PageIntro from './PageIntro'
import PosterMarquee from './PosterMarquee'
import ProjectNames from './ProjectNames'
import Reveal from './Reveal'
import StudioLine from './StudioLine'
import WordsIn from './WordsIn'
import { navTone, NAV_TONE_DARK, NAV_TONE_GREY } from './navTone'
import { getProjectByName, PROJECTS } from './projects'
import { DELTA_NUMEN_URL } from './studio'
import styles from './AboutPage.module.css'

const HEADLINE = 'Ideas that refuse to sit still. We take an idea, give it an identity and a direction, and build the web experience it was meant to become.'
const PROMISE = 'We give ideas an identity, a direction and a home.'
const PRACTICES = [
  { name: 'Brand', line: 'Identities with a pulse.', skills: ['Brand identity', 'Naming', 'Identity systems', 'Art direction'], project: getProjectByName('tierra') },
  { name: 'Motion', line: 'Design that moves.', skills: ['Motion design', 'Film', 'Product motion', 'Title sequences'], project: getProjectByName('absolute') },
  { name: 'Experience', line: 'Websites people step into.', skills: ['Web design', 'Interactive web experiences', 'Interactive worlds'], project: getProjectByName('people') },
]
const STEPS = [
  { name: 'Idea', text: 'We start by listening: what it is, who it is for, why it matters.' },
  { name: 'Identity', text: 'Name, visual system and tone, so it is recognised anywhere.' },
  { name: 'Direction', text: 'Art direction and motion that set the mood of every piece.' },
  { name: 'Web', text: 'An experience built around the idea, ready to go live.' },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro tall>
        <StudioLine />
        <h1 className={styles.statement}><WordsIn text={HEADLINE} /></h1>
      </PageIntro>
      <div className={styles.sections}>
        <Reveal variant="curtain"><div {...navTone(NAV_TONE_DARK, 'light')}><LoopingMedia className={styles.wideMedia} poster="about-trace" video="about-trace" blur /></div></Reveal>
        <section className={styles.lead}>
          <h2 className={styles.statement}><WordsIn text={PROMISE} /></h2>
        </section>
        <section className={styles.practices} aria-label="What we do">
          {PRACTICES.map((practice, index) => (
            <Reveal as="article" className={styles.practice} delay={index * 120} key={practice.name}>
              <div className={styles.practiceBox} data-tag-host>
                <LoopingMedia className={styles.practiceMedia} poster={practice.project.media} video={practice.project.video} />
                <h3 className={styles.practiceName}>
                  <span className={styles.number} aria-hidden="true">{index + 1}</span>
                  {practice.name}
                </h3>
                <div className={styles.practiceFoot}>
                  <p className={styles.practiceLine}>{practice.line}</p>
                  <a className={styles.credit} href={practice.project.url} target="_blank" rel="noopener" style={{ color: practice.project.titleColor }}>
                    {practice.project.name}
                  </a>
                </div>
              </div>
              <ul className={styles.skills}>
                {practice.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </section>
        <Reveal variant="curtain"><section className={styles.band} {...navTone(NAV_TONE_GREY, 'dark')}>
          <div className={styles.bandHead}>
            <h2 className={styles.statement}><WordsIn text={`${PROJECTS.length} projects in four styles, and counting.`} /></h2>
          </div>
          <ProjectNames />
          <PosterMarquee />
        </section></Reveal>
        <Reveal variant="curtain"><div {...navTone(NAV_TONE_DARK, 'light')}><LoopingMedia className={styles.wideMedia} poster="about-pulse" video="about-pulse" blur /></div></Reveal>
        <section className={styles.lead}>
          <h2 className={styles.statement}><WordsIn text="How a project moves." /></h2>
        </section>
        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <Reveal as="li" className={styles.step} delay={index * 140} key={step.name}>
              <span className={`${styles.number} ${styles.stepNumber}`} aria-hidden="true">{index + 1}</span>
              <span className={styles.stepName}>{step.name}</span>
              <p className={styles.quietText}>{step.text}</p>
            </Reveal>
          ))}
        </ol>
        <section className={styles.lead}>
          <h2 className={styles.statement}><WordsIn text="We are the creative division of Delta Numen." /></h2>
          <a className={styles.parentLink} href={DELTA_NUMEN_URL} target="_blank" rel="noopener">Visit Delta Numen</a>
        </section>
        <Reveal variant="curtain"><ContactBanner /></Reveal>
      </div>
    </>
  )
}
