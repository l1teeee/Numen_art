import { useEffect, useRef, useState } from 'react'
import styles from './WordsIn.module.css'

const WORD_STAGGER_MS = 40

export default function WordsIn({ text }: { text: string }) {
  const wordsRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    if (wordsRef.current) observer.observe(wordsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className={styles.words} ref={wordsRef} data-visible={visible || undefined} aria-hidden="true">
        {text.split(' ').map((word, index) => (
          <span className={styles.word} key={index} style={{ transitionDelay: `${index * WORD_STAGGER_MS}ms` }}>{word}</span>
        ))}
      </span>
    </>
  )
}
