import { GAMES_IDS } from '../data/games'
import { TRIBUTES } from '../data/tributes'
import type { GamesId } from '../data/types'
import { TIDBITS } from '../data/tidbits'
import { VICTORS } from '../data/victors'
import { href } from '../lib/router'
import { displayName, ordinal } from '../lib/tributes'

type DotKind = 'victor' | 'known' | 'lost'
interface Dot {
  kind: DotKind
  title?: string
}
interface Row {
  games: number
  dots: Dot[]
  documented: boolean
  /** Mentioned in passing somewhere in the story. */
  mentioned: boolean
}

const MENTIONED = new Set(TIDBITS.map((t) => t.games).filter((g): g is number => g !== undefined))

const QUELLS = [25, 50, 75]

function buildRows(): Row[] {
  const rows: Row[] = []
  for (let g = 1; g <= 75; g++) {
    const slots = g === 50 ? 48 : 24
    const documented = (GAMES_IDS as number[]).includes(g)
    const dots: Dot[] = []
    if (documented) {
      // Only people who actually took a place in the arena (or died holding one).
      const inSlot = TRIBUTES.filter((t) => t.games === (g as GamesId) && !t.replaced)
      const victors = inSlot.filter((t) => t.outcome === 'victor')
      const others = inSlot
        .filter((t) => t.outcome !== 'victor')
        .sort((a, b) => a.district - b.district)
      for (const t of victors) dots.push({ kind: 'victor', title: `${displayName(t)}, District ${t.district}: victor` })
      for (const t of others) dots.push({ kind: 'known', title: `${displayName(t)}, District ${t.district}` })
    } else {
      for (const v of VICTORS.filter((x) => x.games === g)) {
        dots.push({ kind: 'victor', title: `${v.name}, District ${v.district}: victor${v.approx ? ' (Games number estimated)' : ''}` })
      }
    }
    while (dots.length < slots) dots.push({ kind: 'lost' })
    rows.push({ games: g, dots, documented, mentioned: !documented && MENTIONED.has(g) })
  }
  return rows
}

/**
 * Every child ever reaped, one cinder each: 75 Games, three columns,
 * each column ending in a Quarter Quell.
 */
// The record never changes at runtime, so build it once.
const ROWS = buildRows()
const COLUMNS = [ROWS.slice(0, 25), ROWS.slice(25, 50), ROWS.slice(50, 75)]
const ALL_DOTS = ROWS.flatMap((r) => r.dots)
const TOTALS = {
  reaped: ALL_DOTS.length,
  known: ALL_DOTS.filter((d) => d.kind !== 'lost').length,
  victors: ALL_DOTS.filter((d) => d.kind === 'victor').length,
}

export function ReapingGrid() {
  const columns = COLUMNS
  const totals = TOTALS

  return (
    <figure className="reaping-grid">
      <div className="reaping-grid__cols">
        {columns.map((col, ci) => (
          <div className="reaping-grid__col" key={ci}>
            <p className="reaping-grid__era">
              Games {col[0].games}–{col[col.length - 1].games}
            </p>
            <ol className="reaping-grid__rows">
              {col.map((row) => {
                const label =
                  QUELLS.includes(row.games) || row.documented || row.mentioned || row.games % 5 === 0 || row.games === 1
                const body = (
                  <>
                    <span className={`reaping-grid__num${label ? '' : ' is-quiet'}`}>{row.games}</span>
                    <span className="reaping-grid__dots" data-slots={row.dots.length}>
                      {row.dots.map((d, i) => (
                        <span
                          key={i}
                          className={`cinder cinder--${d.kind}`}
                          title={d.title}
                          style={d.kind === 'lost' ? undefined : { ['--delay' as string]: `${(row.games * 18 + i * 9) % 1600}ms` }}
                        />
                      ))}
                    </span>
                  </>
                )
                return (
                  <li
                    key={row.games}
                    className={`reaping-grid__row${row.documented ? ' is-documented' : ''}${row.mentioned ? ' is-mentioned' : ''}${QUELLS.includes(row.games) ? ' is-quell' : ''}${row.games === 50 ? ' is-double' : ''}`}
                  >
                    {row.documented ? (
                      <a href={href(`/games/${row.games}`)} aria-label={`Open the ${ordinal(row.games)} Hunger Games`}>
                        {body}
                      </a>
                    ) : row.mentioned ? (
                      <a
                        href={href('/tidbits', new URLSearchParams({ g: String(row.games) }))}
                        aria-label={`Read what’s known about the ${ordinal(row.games)} Hunger Games`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div aria-hidden="true">{body}</div>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
      <figcaption className="reaping-grid__legend">
        <span>
          <span className="cinder cinder--victor" aria-hidden="true" /> Victor
        </span>
        <span>
          <span className="cinder cinder--known" aria-hidden="true" /> Tribute we can identify
        </span>
        <span>
          <span className="cinder cinder--lost" aria-hidden="true" /> Lost to the record
        </span>
        <span>
          <span className="reaping-grid__mark" aria-hidden="true">25</span> Mentioned in passing
        </span>
        <span className="reaping-grid__tally">
          {totals.known} of {totals.reaped.toLocaleString()} accounted for, {totals.victors} of them victors.
        </span>
      </figcaption>
    </figure>
  )
}
