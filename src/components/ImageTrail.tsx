import { useEffect, useRef } from 'react'
import styles from './ImageTrail.module.css'

const POOL_SIZE = 8
const SPAWN_DISTANCE_PX = 110
const LIFETIME_MS = 1200
const AUTO_INTERVAL_MS = 520
const AUTO_VISIBLE_SHARE = 0.3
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
    let autoTimer = 0

    function preloadImages() {
      if (preloaded) return
      preloaded = true
      for (const url of images) {
        const preload = new Image()
        preload.src = url
      }
    }

    function spawnImage(x: number, y: number) {
      lastX = x
      lastY = y
      const image = pool[spawned % pool.length]
      image.src = images[spawned % images.length]
      image.style.zIndex = String(spawned)
      spawned += 1
      const place = `translate(${x}px, ${y}px) translate(-50%, -50%)`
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

    function spawnAtPointer(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      const box = trailHost.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      if (spawned > 0 && Math.hypot(x - lastX, y - lastY) < SPAWN_DISTANCE_PX) return
      spawnImage(x, y)
    }

    // A slow figure of eight across the block, so each image lands near the last one, like a pointer trail.
    function spawnOnPath() {
      spawnImage(
        trailHost.clientWidth * (0.5 + 0.34 * Math.sin(spawned * 0.38)),
        trailHost.clientHeight * (0.5 + 0.28 * Math.sin(spawned * 0.76)),
      )
    }

    function startAuto() {
      if (autoTimer) return
      preloadImages()
      spawnOnPath()
      autoTimer = window.setInterval(spawnOnPath, AUTO_INTERVAL_MS)
    }

    function stopAuto() {
      window.clearInterval(autoTimer)
      autoTimer = 0
    }

    let inView = false
    let pointerInside = false

    // The trail draws itself whenever the block is in view; a mouse inside the block takes over and leads it.
    function syncAuto() {
      if (inView && !pointerInside) startAuto()
      else stopAuto()
    }

    function handlePointerEnter(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      pointerInside = true
      preloadImages()
      syncAuto()
    }

    function handlePointerLeave(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      pointerInside = false
      syncAuto()
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= AUTO_VISIBLE_SHARE
      syncAuto()
    }, { threshold: [0, AUTO_VISIBLE_SHARE] })
    observer.observe(trailHost)
    trailHost.addEventListener('pointerenter', handlePointerEnter)
    trailHost.addEventListener('pointerleave', handlePointerLeave)
    trailHost.addEventListener('pointermove', spawnAtPointer)
    return () => {
      observer.disconnect()
      stopAuto()
      trailHost.removeEventListener('pointerenter', handlePointerEnter)
      trailHost.removeEventListener('pointerleave', handlePointerLeave)
      trailHost.removeEventListener('pointermove', spawnAtPointer)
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
