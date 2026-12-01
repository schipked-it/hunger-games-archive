import type { CSSProperties } from 'react'
import { district } from '../data/districts'
import type { Tribute } from '../data/types'
import {
  displayName,
  isDead,
  killCount,
  nameNote,
  OUTCOME_LABEL,
  ordinal,
  placementLabel,
  type SortDir,
  type SortKey,
} from '../lib/tributes'
import { useTributeDrawer } from './drawer-context'
import { Flame } from './marks'

interface Column {
  key: string
  label: string
  sort?: SortKey
  className?: string
}

const COLUMNS: Column[] = [
  { key: 'name', label: 'Tribute', sort: 'name' },
  { key: 'games', label: 'Games', sort: 'games', className: 'num' },
  { key: 'district', label: 'District', sort: 'district', className: 'num' },
  { key: 'place', label: 'Place', sort: 'place' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'day', label: 'Day', sort: 'day', className: 'num' },
  { key: 'cause', label: 'How it ended' },
  { key: 'killer', label: 'Killed by' },
  { key: 'kills', label: 'Kills', sort: 'kills', className: 'num' },
  { key: 'actor', label: 'Film actor' },
]

export function TributeTable({
  rows,
  sort,
  dir,
  onSort,
}: {
  rows: Tribute[]
  sort: SortKey
  dir: SortDir
  onSort: (key: SortKey) => void
}) {
  const { open } = useTributeDrawer()
  return (
    <div className="tribute-table-wrap">
      <table className="tribute-table">
        <thead>
          <tr>
            {COLUMNS.map((c) => {
              const active = c.sort === sort
              return (
                <th
                  key={c.key}
                  className={c.className}
                  scope="col"
                  aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}
                >
                  {c.sort ? (
                    <button type="button" className={active ? 'is-active' : ''} onClick={() => onSort(c.sort!)}>
                      {c.label}
                      <span className="sort-caret" aria-hidden="true">
                        {active ? (dir === 'asc' ? '▲' : '▼') : '▵'}
                      </span>
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => {
            const kills = killCount(t.id)
            return (
              <tr
                key={t.id}
                className={`${isDead(t) ? 'is-fallen' : ''}${t.outcome === 'victor' ? ' is-victor' : ''}`}
                style={{ '--d': district(t.district).color } as CSSProperties}
              >
                <th scope="row">
                  <button type="button" className="tribute-table__name" onClick={() => open(t.id)} aria-haspopup="dialog">
                    {t.outcome === 'victor' && <Flame size={12} tone="gold" />}
                    {displayName(t)}
                  </button>
                  {nameNote(t) && <span className="tribute-table__note">{nameNote(t)}</span>}
                </th>
                <td className="num">{ordinal(t.games)}</td>
                <td className="num">
                  <span className="tribute-table__dist">{t.district}</span>
                </td>
                <td>{placementLabel(t)}</td>
                <td>{OUTCOME_LABEL[t.outcome]}</td>
                <td className="num">{t.day ?? '—'}</td>
                <td className="tribute-table__cause">{t.cause ?? '—'}</td>
                <td>{t.killer ?? '—'}</td>
                <td className="num">{kills || '—'}</td>
                <td>{t.actor ?? '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
