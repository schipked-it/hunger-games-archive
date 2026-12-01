import { useState, type CSSProperties } from 'react'
import { district } from '../data/districts'
import { VICTORS } from '../data/victors'
import { href } from '../lib/router'
import { useTributeDrawer } from './drawer-context'

const pos = (g: number) => `${((g - 1) / 74) * 100}%`

/** A 1–75 heat line with each datable victor pinned to their Games, and the names beneath. */
export function VictorStrip() {
  const { open } = useTributeDrawer()
  const [hot, setHot] = useState<string | null>(null)
  const dated = VICTORS.filter((v) => v.games).sort((a, b) => a.games! - b.games!)

  return (
    <div className="victor-strip">
      <div className="victor-strip__axis" aria-hidden="true">
        <span className="victor-strip__line" />
        {[1, 25, 50, 75].map((g) => (
          <span key={g} className="victor-strip__tick" style={{ left: pos(g) }}>
            {g}
          </span>
        ))}
        {dated.map((v) => (
          <span
            key={v.id}
            className={`victor-strip__pin${hot === v.id ? ' is-hot' : ''}`}
            style={{ left: pos(v.games!), '--d': district(v.district).color } as CSSProperties}
          />
        ))}
      </div>
      <ol className="victor-strip__list">
        {dated.map((v) => {
          const label = (
            <>
              <span className="victor-strip__g">
                {v.approx ? '≈' : ''}
                {v.games}
              </span>
              <span className="victor-strip__name">{v.name}</span>
              <span className="victor-strip__d">District {v.district}</span>
            </>
          )
          const handlers = {
            onMouseEnter: () => setHot(v.id),
            onMouseLeave: () => setHot(null),
            onFocus: () => setHot(v.id),
            onBlur: () => setHot(null),
          }
          return (
            <li key={v.id} style={{ '--d': district(v.district).color } as CSSProperties}>
              {v.tributeId ? (
                <button type="button" onClick={() => open(v.tributeId!)} aria-haspopup="dialog" {...handlers}>
                  {label}
                </button>
              ) : (
                <a href={href('/victors')} {...handlers}>
                  {label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
      <p className="victor-strip__key">
        ≈ marks a Games number worked out from the books rather than stated outright. A few numbers come from the films and
        their tie-in material; the Victors page says which.
      </p>
    </div>
  )
}
