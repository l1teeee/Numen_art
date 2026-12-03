import { useEffect } from 'react'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import HomePage from './components/HomePage'
import SiteFooter from './components/SiteFooter'
import SiteNav from './components/SiteNav'
import WorkPage from './components/WorkPage'
import { usePath } from './components/router'
import styles from './App.module.css'

const SITE_URL = 'https://art.delta-numen.com'
const ROUTES = [
  { path: '/', title: 'Numen Art | Brand, Motion and Web Experiences - Delta Numen', Page: HomePage, footer: true },
  { path: '/work', title: 'Work | Numen Art', Page: WorkPage, footer: true },
  { path: '/about', title: 'About | Numen Art', Page: AboutPage, footer: true },
  { path: '/contact', title: 'Contact | Numen Art', Page: ContactPage, footer: false },
]

function App() {
  const path = usePath()
  const route = ROUTES.find((candidate) => candidate.path === path) ?? ROUTES[0]

  useEffect(() => {
    document.title = route.title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}${route.path}`)
  }, [route])

  return (
    <>
      <SiteNav />
      <main className={styles.main}>
        <route.Page key={route.path} />
      </main>
      {route.footer && <SiteFooter />}
    </>
  )
}

export default App
