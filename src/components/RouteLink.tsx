import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { navigate } from './router'

type RouteLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & { to: string }

export default function RouteLink({ to, children, ...anchorProps }: RouteLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Modified clicks keep the browser's own behaviour, such as opening a new tab.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }

  return (
    <a {...anchorProps} href={to} onClick={handleClick}>
      {children}
    </a>
  )
}
