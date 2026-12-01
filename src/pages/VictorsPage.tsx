import { useMemo, useState, type CSSProperties } from 'react'
import { Page } from '../components/Layout'
import { VictorStrip } from '../components/VictorStrip'
import { useTributeDrawer } from '../components/drawer-context'
import { DistrictTag, Flame } from '../components/marks'
import { district } from '../data/districts'
import { VICTORS } from '../data/victors'
import { href } from '../lib/router'
import { ordinal } from '../lib/tributes'

type VSort = 'games' | 'district' | 'name'

export function VictorsPage() {
  const { open } = useTributeDrawer()
  const [sort, setSort] = useState<VSort>('games')

  const rows = useMemo(() => {
    const list = [...VICTORS]
    const byGames = (a: (typeof list)[number], b: (typeof list)[number]) => (a.games ?? 999) - (b.games ?? 999)
    if (sort === 'games') list.sort((a, b) => byGames(a, b) || a.district - b.district)
    if (sort === 'district') list.sort((a, b) => a.district - b.district || byGames(a, b))
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [sort])

  return (
    <Page className="victors-page">
      <header className="page-head">
        <h1>Victors</h1>
        <p>
          Seventy-five victors were crowned before the war. These are the ones the books and films name or describe.
          Victors with no Games number are known only from the 75th, when they were sent back in.
        </p>
      </header>

      <VictorStrip />

      <div className="toolbar toolbar--compact">
        <div className="segmented" role="group" aria-label="Sort victors by">
          {(['games', 'district', 'name'] as VSort[]).map((k) => (
            <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}>
              {k === 'games' ? 'By Games' : k === 'district' ? 'By district' : 'By name'}
            </button>
          ))}
        </div>
      </div>

      <ol className="victor-list">
        {rows.map((v) => (
          <li key={v.id} style={{ '--d': district(v.district).color } as CSSProperties}>
            <span className="victor-list__games">
              {v.games ? (
                <>
                  {v.approx && <span title="Estimated from the text">≈</span>}
                  {ordinal(v.games)}
                  {v.numberSource && <span className="victor-list__src">per {v.numberSource}</span>}
                </>
              ) : (
                <span className="muted">Year unknown</span>
              )}
            </span>
            <span className="victor-list__main">
              <span className="victor-list__name">
                <Flame size={14} tone="gold" />
                {v.tributeId ? (
                  <button type="button" className="link-button" onClick={() => open(v.tributeId!)} aria-haspopup="dialog">
                    {v.name}
                  </button>
                ) : (
                  v.name
                )}
              </span>
              <span className="victor-list__how">{v.how}</span>
              {v.later && <span className="victor-list__later">{v.later}</span>}
            </span>
            <DistrictTag id={v.district} size="sm" />
          </li>
        ))}
      </ol>
      <p className="footnote">
        The books never name the victors of Districts 5, 9 and 10 who died in the 75th; they appear in the tribute index by
        district. For every passing mention of an older Games, see <a href={href('/tidbits')}>Tidbits</a>.
      </p>
    </Page>
  )
}
