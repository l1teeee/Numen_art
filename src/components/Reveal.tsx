import { useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import styles from './Reveal.module.css'

type RevealProps = {
  as?: 'div' | 'span' | 'article' | 'li'
  className?: string
  delay?: number
  variant?: 'rise' | 'curtain'
  children: ReactNode
}

// Rises into place the first time it scrolls into view; the element itself is rendered, so no wrapper changes the layout.
export default function Reveal({ as: Element = 'div', className, delay = 0, variant = 'rise', children }: RevealProps) {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!element) return
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setRevealed(true)
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -8% 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [element])

  return (
    <Element ref={setElement} className={[styles.reveal, variant === 'curtain' && styles.curtain, className].filter(Boolean).join(' ')} data-revealed={revealed || undefined} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Element>
  )
}
