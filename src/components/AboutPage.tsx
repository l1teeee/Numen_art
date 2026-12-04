import ContactBanner from './ContactBanner'
import LoopingMedia from './LoopingMedia'
import PageIntro from './PageIntro'
import ProjectNames from './ProjectNames'
import StudioLine from './StudioLine'
import WordsIn from './WordsIn'
import { PROJECTS } from './projects'
import { DELTA_NUMEN_URL } from './studio'
import styles from './AboutPage.module.css'

const HEADLINE = 'Ideas that refuse to sit still. We take an idea, give it an identity and a direction, and build the web experience it was meant to become.'
const PROMISE = 'We give ideas an identity, a direction and a home.'
const PRACTICES = [
  { name: 'Brand', line: 'Identities with a pulse.', skills: ['Brand identity', 'Naming', 'Identity systems', 'Art direction'] },
  { name: 'Motion', line: 'Design that moves.', skills: ['Motion design', 'Film', 'Product motion', 'Title sequences'] },
  { name: 'Experience', line: 'Websites people step into.', skills: ['Web design', 'Interactive web experiences', 'Interactive worlds'] },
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
        <LoopingMedia className={styles.wideMedia} poster="about-trace" video="about-trace" blur />
        <section className={styles.lead}>
          <h2 className={styles.statement}><WordsIn text={PROMISE} /></h2>
        </section>
        <section className={styles.practices} aria-label="What we do">
          {PRACTICES.map((practice, index) => (
            <article className={styles.practice} key={practice.name}>
              <div className={styles.practiceBox}>
                <h3 className={styles.practiceName}>
                  <span className={styles.number} aria-hidden="true">{index + 1}</span>
                  {practice.name}
                </h3>
                <p className={styles.quietText}>{practice.line}</p>
              </div>
              <ul className={styles.skills}>
                {practice.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        <section className={styles.band}>
          <div className={styles.bandHead}>
            <h2 className={styles.statement}><WordsIn text={`${PROJECTS.length} projects in four styles, and counting.`} /></h2>
          </div>
          <ProjectNames />
        </section>
        <LoopingMedia className={styles.wideMedia} poster="about-pulse" video="about-pulse" blur />
        <section className={styles.lead}>
          <h2 className={styles.statement}><WordsIn text="How a project moves." /></h2>
        </section>
        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <li className={styles.step} key={step.name}>
              <div className={styles.stepBox}>
                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                <span className={styles.stepName}>{step.name}</span>
              </div>
              <p className={styles.quietText}>{step.text}</p>
            </li>
          ))}
        </ol>
        <section className={styles.lead}>
          <h2 className={styles.statement}><WordsIn text="We are the creative division of Delta Numen." /></h2>
          <a className={styles.parentLink} href={DELTA_NUMEN_URL} target="_blank" rel="noopener">Visit Delta Numen</a>
        </section>
        <ContactBanner />
      </div>
    </>
  )
}
