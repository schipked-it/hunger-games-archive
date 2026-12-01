import { useId } from 'react'
import { district } from '../data/districts'
import type { Outcome } from '../data/types'
import { OUTCOME_LABEL } from '../lib/tributes'

/** A small two-tone flame. `live` makes it flicker. */
export function Flame({ size = 18, live = false, tone = 'fire' }: { size?: number; live?: boolean; tone?: 'fire' | 'gold' }) {
  const id = useId()
  const outer = tone === 'gold' ? ['#fff1b8', '#f0c25a', '#c88a1e'] : ['#ffd27a', '#ff7a2f', '#c7311c']
  return (
    <svg
      className={live ? 'flame flicker' : 'flame'}
      width={size}
      height={(size * 32) / 24}
      viewBox="0 0 24 32"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-o`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={outer[2]} />
          <stop offset="0.55" stopColor={outer[1]} />
          <stop offset="1" stopColor={outer[0]} />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id}-o)`}
        d="M12.6 1.2c.9 4.6 7.4 8.1 7.4 16.4a8 8 0 0 1-16 0c0-4.3 2.1-6.7 3.4-8.5.4 2.1 1.6 3.4 3.2 3.6-1-4.3-.2-8.3 2-11.5z"
      />
      <path
        fill="#fff3d0"
        opacity="0.85"
        d="M12.2 15.4c.6 2.9 4 4.2 4 8.1a4.2 4.2 0 0 1-8.4 0c0-1.9.9-3.1 1.8-4 .2 1 .8 1.7 1.7 1.8-.4-2.1 0-4.1.9-5.9z"
      />
    </svg>
  )
}

export function DistrictTag({ id, size = 'md' }: { id: number; size?: 'sm' | 'md' }) {
  const d = district(id)
  return (
    <span className={`district-tag district-tag--${size}`} style={{ ['--d' as string]: d.color }} title={d.industry}>
      <span className="district-tag__notch" aria-hidden="true" />
      District {id}
    </span>
  )
}

const OUTCOME_GLYPH: Record<Outcome, string> = {
  victor: '',
  arena: '✕',
  'pre-games': '✕',
  rescued: '↑',
  captured: '⛓',
}

export function OutcomeMark({ outcome }: { outcome: Outcome }) {
  return (
    <span className={`outcome outcome--${outcome}`}>
      {outcome === 'victor' ? <Flame size={11} tone="gold" live /> : <span aria-hidden="true">{OUTCOME_GLYPH[outcome]}</span>}
      {OUTCOME_LABEL[outcome]}
    </span>
  )
}

/** A burnt-away corner for the fallen. The rim glows when the card is hovered. */
export function BurntCorner() {
  return (
    <svg className="burnt-corner" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path
        className="burnt-corner__rim"
        d="M120 0v104c-6-5-9-15-17-17-9-2-12 6-19 3-8-3-6-14-13-19-7-5-15 1-20-6-5-6 1-14-3-21-4-7-14-5-17-12-3-7 4-12 1-19-2-6-9-8-11-13z"
      />
      <path
        className="burnt-corner__char"
        d="M120 0v92c-5-4-8-11-14-12-8-1-11 6-17 3-7-3-5-12-11-16-6-4-13 1-17-5-4-5 1-12-2-18-3-6-12-4-14-10-3-6 3-10 1-16-2-5-7-7-9-11z"
      />
    </svg>
  )
}
