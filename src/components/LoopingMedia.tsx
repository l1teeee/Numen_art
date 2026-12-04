import { useEffect, useRef, useState } from 'react'
import { playIfAllowed } from './playIfAllowed'
import styles from './LoopingMedia.module.css'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export default function LoopingMedia({ poster, video, blur, className }: { poster: string; video?: string; blur?: boolean; className?: string }) {
  const mediaRef = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement || window.matchMedia(REDUCED_MOTION_QUERY).matches) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) playIfAllowed(videoElement)
        else videoElement.pause()
      })
    })
    if (mediaRef.current) observer.observe(mediaRef.current)
    return () => observer.disconnect()
  }, [video])

  return (
    <span className={className ? `${styles.media} ${className}` : styles.media} ref={mediaRef}>
      <img className={styles.fill} src={`/media/${poster}.jpg`} alt="" loading="lazy" decoding="async" />
      {video && (
        <video
          className={styles.fill}
          ref={videoRef}
          src={`/media/${video}.mp4`}
          data-playing={playing || undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
        />
      )}
      {video && blur && <span className="video-blur" aria-hidden="true" />}
    </span>
  )
}
