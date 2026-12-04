// Pill colours for sections that pass under the fixed nav; a project uses its own titleColor.
export const NAV_TONE_DARK = '#111111'
export const NAV_TONE_GREY = '#e6e6e6'
export const NAV_TONE_ACCENT = 'var(--editorial-accent)'

export type NavInk = 'dark' | 'light'

export function navTone(color: string, ink: NavInk) {
  return { 'data-nav-tone': color, 'data-nav-ink': ink }
}
