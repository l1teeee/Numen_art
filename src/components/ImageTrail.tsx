import { useEffect, useRef } from 'react'
import styles from './ImageTrail.module.css'

const POOL_SIZE = 8
const SPAWN_DISTANCE_PX = 110
const IMAGE_WIDTH_PX = 200
const IMAGE_HEIGHT_PX = 250
const LIFETIME_MS = 1200
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export default function ImageTrail({ images }: { images: string[] }) {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    const host = layer?.parentElement
    if (!layer || !host || window.matchMedia(REDUCED_MOTION_QUERY).matches) return
    const trailHost: HTMLElement = host
    const pool = Array.from(layer.querySelectorAll('img'))
    let spawned = 0
    let lastX = 0
    let lastY = 0
    let preloaded = false

    function preloadImages() {
      if (preloaded) return
      preloaded = true
      for (const url of images) {
        const preload = new Image()
        preload.src = url
      }
    }

    function spawnAt(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      const box = trailHost.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      if (spawned > 0 && Math.hypot(x - lastX, y - lastY) < SPAWN_DISTANCE_PX) return
      lastX = x
      lastY = y
      const image = pool[spawned % pool.length]
      image.src = images[spawned % images.length]
      image.style.zIndex = String(spawned)
      spawned += 1
      const place = `translate(${x - IMAGE_WIDTH_PX / 2}px, ${y - IMAGE_HEIGHT_PX / 2}px)`
      image.animate(
        [
          { opacity: 0, transform: `${place} scale(0.85)` },
          { opacity: 1, transform: `${place} scale(1)`, offset: 0.15 },
          { opacity: 1, transform: `${place} scale(1)`, offset: 0.7 },
          { opacity: 0, transform: `${place} scale(0.95)` },
        ],
        { duration: LIFETIME_MS, easing: 'ease-out' },
      )
    }

    trailHost.addEventListener('pointerenter', preloadImages)
    trailHost.addEventListener('pointermove', spawnAt)
    return () => {
      trailHost.removeEventListener('pointerenter', preloadImages)
      trailHost.removeEventListener('pointermove', spawnAt)
    }
  }, [images])

  return (
    <div className={styles.layer} ref={layerRef} aria-hidden="true">
      {Array.from({ length: POOL_SIZE }, (_, index) => (
        <img className={styles.image} key={index} alt="" />
      ))}
    </div>
  )
}
