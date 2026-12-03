import { useSyncExternalStore } from 'react'

const NAVIGATION_EVENT = 'numen:navigate'

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  window.addEventListener(NAVIGATION_EVENT, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(NAVIGATION_EVENT, onChange)
  }
}

// "/work/" and "/work" are the same page.
function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path
}

export function usePath() {
  return useSyncExternalStore(subscribe, currentPath)
}

export function navigate(path: string) {
  if (path !== currentPath()) {
    window.history.pushState(null, '', path)
    window.dispatchEvent(new Event(NAVIGATION_EVENT))
  }
  window.scrollTo(0, 0)
}
