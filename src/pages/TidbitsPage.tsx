import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Page } from '../components/Layout'
import { useTributeDrawer } from '../components/drawer-context'
import { GAMES_IDS } from '../data/games'
import { TIDBIT_KINDS, TIDBIT_SOURCES, TIDBITS, type Tidbit, type TidbitKind, type TidbitSource } from '../data/tidbits'
import { href } from '../lib/router'
import { ordinal } from '../lib/tributes'

const KIND_COLOR: Record<TidbitKind, string> = {
  Arena: '#3fb4c9',
  Victor: '#e9c46a',
  Tribute: '#ff7a3d',
  History: '#c9a3f2',
  Rules: '#d7263d',
}

function groupLabel(items: Tidbit[]): string {
  const t = items[0]
  if (t.games === undefined) return 'Year unknown'
  if (t.games === 0) return 'Before the 1st'
  if (t.games === 76) return 'After the war'
  const to = Math.max(...items.map((x) => x.gamesTo ?? 0))
  if (to) return `${ordinal(t.games)}–${ordinal(to)}`
  return `${items.every((x) => x.approx) ? '≈ ' : ''}${ordinal(t.games)}`
}

function groupKey(t: Tidbit): number {
  if (t.games === undefined) return 1000
  return t.games
}

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v]
}

export function TidbitsPage({ params }: { params: URLSearchParams }) {
  const { open } = useTributeDrawer()
  const [sources, setSources] = useState<TidbitSource[]>([])
  const [kinds, setKinds] = useState<TidbitKind[]>([])
  const [newest, setNewest] = useState(false)
  const [q, setQ] = useState('')
  const focusGames = params.get('g')

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const list = TIDBITS.filter(
      (t) =>
        (!sources.length || sources.includes(t.source)) &&
        (!kinds.length || kinds.includes(t.kind)) &&
        (!needle || `${t.title} ${t.text} ${t.source}`.toLowerCase().includes(needle)),
    )
    const map = new Map<number, Tidbit[]>()
    for (const t of list) {
      const k = groupKey(t)
      map.set(k, [...(map.get(k) ?? []), t])
    }
    const keys = [...map.keys()].sort((a, b) => {
      // "Year unknown" always sits at the end.
      if (a === 1000) return 1
      if (b === 1000) return -1
      return newest ? b - a : a - b
    })
    return { keys, map, count: list.length }
  }, [sources, kinds, newest, q])

  // Arriving from the reaping grid with ?g=25 scrolls to that Games.
  useEffect(() => {
    if (!focusGames) return
    const el = document.getElementById(`tidbits-${focusGames}`)
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }, [focusGames])

  return (
    <Page className="tidbits-page">
      <header className="page-head">
        <h1>Tidbits</h1>
        <p>
          Every other Games the story mentions in passing: tapes the characters rewatch, years they remember, history
          they’re taught. Most of the 75 Games survive only as a line or two, and here they all are, in order.
        </p>
      </header>

      <div className="toolbar toolbar--tidbits">
        <label className="search">
          <span className="visually-hidden">Search tidbits</span>
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input type="search" placeholder="Search flood, mirrors, Titus…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="segmented" role="group" aria-label="Order">
          <button type="button" aria-pressed={!newest} onClick={() => setNewest(false)}>
            Oldest first
          </button>
          <button type="button" aria-pressed={newest} onClick={() => setNewest(true)}>
            Newest first
          </button>
        </div>
      </div>

      <div className="filters is-open">
        <fieldset className="filter-group">
          <legend>Where it’s mentioned</legend>
          <div className="filter-group__chips">
            {TIDBIT_SOURCES.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={sources.includes(s.id)}
                onClick={() => setSources(toggle(sources, s.id))}
                title={s.note ?? s.id}
              >
                {s.short}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="filter-group">
          <legend>About</legend>
          <div className="filter-group__chips">
            {TIDBIT_KINDS.map((k) => (
              <button
                key={k}
                type="button"
                className="chip"
                aria-pressed={kinds.includes(k)}
                onClick={() => setKinds(toggle(kinds, k))}
                style={{ '--d': KIND_COLOR[k] } as CSSProperties}
              >
                {k === 'Victor' ? 'Victors' : k === 'Tribute' ? 'Tributes' : k === 'Arena' ? 'Arenas' : k}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="results-bar" aria-live="polite">
        <p>
          <span>
            Showing <strong>{groups.count}</strong> of {TIDBITS.length} tidbits
          </span>
          {(sources.length > 0 || kinds.length > 0 || q) && (
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setSources([])
                setKinds([])
                setQ('')
              }}
            >
              Clear filters
            </button>
          )}
        </p>
      </div>

      {groups.count === 0 ? (
        <div className="empty">
          <p>No tidbit matches all of those filters. Remove one to see more.</p>
        </div>
      ) : (
        <ol className="tidbit-timeline">
          {groups.keys.map((k) => {
            const items = groups.map.get(k)!
            const documented = (GAMES_IDS as number[]).includes(k)
            return (
              <li key={k} id={`tidbits-${k}`} className={`tidbit-group${String(k) === focusGames ? ' is-focus' : ''}`}>
                <div className="tidbit-group__when">
                  <span className="tidbit-group__num">{groupLabel(items)}</span>
                  {documented && (
                    <a className="tidbit-group__link" href={href(`/games/${k}`)}>
                      Open the {ordinal(k)}
                    </a>
                  )}
                </div>
                <div className="tidbit-group__items">
                  {items.map((t, i) => (
                    <article
                      key={t.id}
                      className="tidbit"
                      style={{ '--k': KIND_COLOR[t.kind], '--stagger': `${Math.min(i, 6) * 40}ms` } as CSSProperties}
                    >
                      <p className="tidbit__kind">{t.kind}</p>
                      <h2 className="tidbit__title">{t.title}</h2>
                      <p className="tidbit__text">{t.text}</p>
                      <footer className="tidbit__foot">
                        <span className="tidbit__source">
                          <cite>{t.source}</cite>
                          {t.where && <span>, {t.where}</span>}
                        </span>
                        {t.numberNote && <span className="tidbit__note">{t.numberNote}</span>}
                        {t.tributeId && (
                          <button type="button" className="link-button" onClick={() => open(t.tributeId!)} aria-haspopup="dialog">
                            See their record
                          </button>
                        )}
                      </footer>
                    </article>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </Page>
  )
}
