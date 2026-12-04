import { useEffect, useRef, useState } from 'react'
import { HERO_CLIPS } from './heroClips'
import { navTone, NAV_TONE_DARK } from './navTone'
import { playIfAllowed } from './playIfAllowed'
import styles from './HeroReel.module.css'

const MOBILE_QUERY = '(max-width: 767px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export default function HeroReel() {
  const [allowVideo] = useState(() => !window.matchMedia(REDUCED_MOTION_QUERY).matches)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches)
  const [activeIndex, setActiveIndex] = useState(0)
  const [onScreen, setOnScreen] = useState(false)
  const reelRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const nextIndex = (activeIndex + 1) % HERO_CLIPS.length
  const loopsAlone = HERO_CLIPS.length === 1

  useEffect(() => {
    const viewport = window.matchMedia(MOBILE_QUERY)
    const updateViewport = () => setIsMobile(viewport.matches)
    viewport.addEventListener('change', updateViewport)
    return () => viewport.removeEventListener('change', updateViewport)
  }, [])

  useEffect(() => {
    const reel = reelRef.current
    if (!reel) return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(reel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return
      if (index === activeIndex && onScreen && allowVideo) {
        if (video.paused) playIfAllowed(video)
      } else if (!video.paused) video.pause()
    })
  }, [activeIndex, onScreen, allowVideo, isMobile])

  function showNextClip() {
    const video = videoRefs.current[nextIndex]
    if (video) video.currentTime = 0
    setActiveIndex(nextIndex)
  }

  return (
    <div className={styles.reel} ref={reelRef} aria-hidden="true" {...navTone(NAV_TONE_DARK, 'light')}>
      {HERO_CLIPS.map((name, index) => {
        const file = isMobile ? `${name}-mobile` : name
        const isActive = index === activeIndex
        return (
          <video
            key={name}
            data-intro-wait={isActive || undefined}
            ref={(video) => { videoRefs.current[index] = video }}
            className={isActive ? `${styles.clip} ${styles.clipActive}` : styles.clip}
            src={allowVideo ? `/media/${file}.mp4` : undefined}
            poster={`/media/${file}.jpg`}
            muted
            playsInline
            loop={loopsAlone}
            preload={allowVideo && onScreen && (isActive || index === nextIndex) ? 'auto' : 'none'}
            onEnded={isActive ? showNextClip : undefined}
          />
        )
      })}
      <div className={styles.tint} />
    </div>
  )
}
