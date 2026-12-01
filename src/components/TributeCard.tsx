import type { CSSProperties } from 'react'
import { district } from '../data/districts'
import type { Tribute } from '../data/types'
import { displayName, isDead, killCount, nameNote, ordinal, placementLabel } from '../lib/tributes'
import { useTributeDrawer } from './drawer-context'
import { BurntCorner, Flame, OutcomeMark } from './marks'

function returningLine(t: Tribute): string {
  if (!t.wonGames) return ''
  return /^\d/.test(t.wonGames) ? `Returning victor of the ${t.wonGames.split(',')[0]} Games.` : 'Returning victor.'
}

export function TributeCard({ t, index = 0, showGames = true }: { t: Tribute; index?: number; showGames?: boolean }) {
  const { open } = useTributeDrawer()
  const d = district(t.district)
  const kills = killCount(t.id)
  const dead = isDead(t)
  const style = {
    '--d': d.color,
    '--stagger': `${Math.min(index, 14) * 28}ms`,
  } as CSSProperties

  return (
    <button
      type="button"
      className={`tribute-card${dead ? ' is-fallen' : ''}${t.outcome === 'victor' ? ' is-victor' : ''}`}
      style={style}
      onClick={() => open(t.id)}
      aria-haspopup="dialog"
    >
      {dead && <BurntCorner />}
      <span className="tribute-card__top">
        <span className="tribute-card__district">
          <span className="tribute-card__dnum">{t.district}</span>
          <span className="tribute-card__dlabel">
            District {t.district}
            <span className="tribute-card__industry">{d.industry}</span>
          </span>
        </span>
        {showGames && <span className="tribute-card__games">{ordinal(t.games)} Games</span>}
      </span>

      <span className="tribute-card__name">
        {t.outcome === 'victor' && <Flame size={16} tone="gold" live />}
        {displayName(t)}
      </span>
      {nameNote(t) && <span className="tribute-card__note">{nameNote(t)}</span>}

      <span className="tribute-card__cause">
        {t.cause ?? (t.outcome === 'victor' ? 'Last one standing.' : returningLine(t))}
      </span>

      <span className="tribute-card__meta">
        <span className="tribute-card__place">{placementLabel(t)}</span>
        <OutcomeMark outcome={t.outcome} />
        {t.day && <span>Day {t.day}</span>}
        {kills > 0 && (
          <span>
            {kills} {kills === 1 ? 'kill' : 'kills'}
          </span>
        )}
      </span>
    </button>
  )
}
