function once(target: EventTarget, events: string[]): Promise<void> {
  return new Promise((resolve) => {
    for (const name of events) target.addEventListener(name, () => resolve(), { once: true })
  })
}

// Resolves when the document, its fonts and every clip marked data-intro-wait can be shown; a failed clip does not hold the page.
export function waitForPageReady(): Promise<void> {
  const documentLoaded = document.readyState === 'complete' ? Promise.resolve() : once(window, ['load'])
  const fontsLoaded = document.fonts.ready.then(() => undefined)
  const clipsReady = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-intro-wait]')).map((video) =>
    video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA ? Promise.resolve() : once(video, ['canplay', 'error']),
  )
  return Promise.all([documentLoaded, fontsLoaded, ...clipsReady]).then(() => undefined)
}
