import type { ReactNode } from 'react'
import { href } from '../lib/router'
import { Flame } from './marks'

const NAV = [
  { path: '/games', label: 'Games' },
  { path: '/tributes', label: 'Tributes' },
  { path: '/victors', label: 'Victors' },
  { path: '/tidbits', label: 'Tidbits' },
]

export function Header({ path }: { path: string }) {
  return (
    <header className="site-header">
      <a className="brand" href={href('/')}>
        <Flame size={16} live />
        <span className="brand__text">The Reaping Record</span>
      </a>
      <nav aria-label="Main">
        <ul>
          {NAV.map((n) => {
            const current = path === n.path || path.startsWith(`${n.path}/`)
            return (
              <li key={n.path}>
                <a href={href(n.path)} aria-current={current ? 'page' : undefined}>
                  {n.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Compiled from Suzanne Collins’s novels and the Lionsgate films. Where the books and films disagree, the books win and
        the difference is noted. A fan reference, not affiliated with the author, the publisher or the studio.
      </p>
    </footer>
  )
}

export function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <main id="main" tabIndex={-1} className={`page ${className}`}>
      {children}
    </main>
  )
}
