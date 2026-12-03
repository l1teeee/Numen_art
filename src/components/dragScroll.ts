const DRAG_THRESHOLD_PX = 5
const FRICTION_PER_FRAME = 0.95
const FRAME_MS = 16
const MIN_SPEED_PX_PER_MS = 0.02
// A pointer that rested this long before release is placing the list, not throwing it.
const STALE_MOVE_MS = 80
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// Lets a mouse grab the list and throw it; touch and trackpads keep their native scrolling.
export function addDragScroll(track: HTMLElement): () => void {
  const glides = !window.matchMedia(REDUCED_MOTION_QUERY).matches
  let pointerId: number | null = null
  let startX = 0
  let startScrollLeft = 0
  let dragged = false
  let lastX = 0
  let lastTime = 0
  let speed = 0
  let glideFrame = 0

  // Mandatory snapping re-snaps every scripted scroll, so it is lifted while the mouse or the glide moves the list.
  function suspendSnap() {
    track.style.scrollSnapType = 'none'
  }

  function restoreSnap() {
    track.style.scrollSnapType = ''
  }

  function stopGlide() {
    cancelAnimationFrame(glideFrame)
    glideFrame = 0
    restoreSnap()
  }

  function glide(previousTime: number) {
    glideFrame = requestAnimationFrame((time) => {
      const elapsed = time - previousTime
      track.scrollLeft += speed * elapsed
      speed *= FRICTION_PER_FRAME ** (elapsed / FRAME_MS)
      if (Math.abs(speed) > MIN_SPEED_PX_PER_MS) glide(time)
      else {
        glideFrame = 0
        restoreSnap()
      }
    })
  }

  function handlePointerDown(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    stopGlide()
    pointerId = event.pointerId
    startX = event.clientX
    startScrollLeft = track.scrollLeft
    lastX = event.clientX
    lastTime = event.timeStamp
    speed = 0
    dragged = false
  }

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerId !== pointerId) return
    // The button was released outside the list before the drag started, so no pointerup arrived here.
    if (event.buttons === 0) {
      pointerId = null
      return
    }
    const travelled = startX - event.clientX
    if (!dragged) {
      if (Math.abs(travelled) < DRAG_THRESHOLD_PX) return
      dragged = true
      track.setPointerCapture(event.pointerId)
      track.toggleAttribute('data-dragging', true)
      suspendSnap()
    }
    track.scrollLeft = startScrollLeft + travelled
    const elapsed = event.timeStamp - lastTime
    if (elapsed > 0) speed = (lastX - event.clientX) / elapsed
    lastX = event.clientX
    lastTime = event.timeStamp
  }

  function handlePointerEnd(event: PointerEvent) {
    if (event.pointerId !== pointerId) return
    pointerId = null
    if (!dragged) return
    track.toggleAttribute('data-dragging', false)
    const thrown = event.timeStamp - lastTime < STALE_MOVE_MS && Math.abs(speed) > MIN_SPEED_PX_PER_MS
    if (glides && thrown) glide(event.timeStamp)
    else restoreSnap()
  }

  // The click that ends a drag would otherwise open the project under the pointer.
  function swallowClickAfterDrag(event: MouseEvent) {
    if (!dragged) return
    dragged = false
    event.preventDefault()
    event.stopPropagation()
  }

  // Links and images start a native drag of their own, which would steal the pointer.
  function preventNativeDrag(event: DragEvent) {
    event.preventDefault()
  }

  track.addEventListener('pointerdown', handlePointerDown)
  track.addEventListener('pointermove', handlePointerMove)
  track.addEventListener('pointerup', handlePointerEnd)
  track.addEventListener('pointercancel', handlePointerEnd)
  track.addEventListener('click', swallowClickAfterDrag, true)
  track.addEventListener('dragstart', preventNativeDrag)
  track.addEventListener('wheel', stopGlide, { passive: true })

  return () => {
    stopGlide()
    track.toggleAttribute('data-dragging', false)
    track.removeEventListener('pointerdown', handlePointerDown)
    track.removeEventListener('pointermove', handlePointerMove)
    track.removeEventListener('pointerup', handlePointerEnd)
    track.removeEventListener('pointercancel', handlePointerEnd)
    track.removeEventListener('click', swallowClickAfterDrag, true)
    track.removeEventListener('dragstart', preventNativeDrag)
    track.removeEventListener('wheel', stopGlide)
  }
}
