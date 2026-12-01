import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { Page } from '../components/Layout'
import { TributeCard } from '../components/TributeCard'
import { TributeTable } from '../components/TributeTable'
import { DISTRICTS } from '../data/districts'
import { GAMES } from '../data/games'
import type { Gender, GamesId, Outcome } from '../data/types'
import { replaceParams } from '../lib/router'
import {
  activeFilterCount,
  ALL_TRIBUTES,
  DEFAULT_QUERY,
  filterTributes,
  GENDER_LABEL,
  OUTCOME_LABEL,
  OUTCOMES,
  parseQuery,
  serializeQuery,
  SORT_LABEL,
  sortTributes,
  type Query,
  type SortKey,
} from '../lib/tributes'

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v]
}

/** The natural first direction for each sort: most kills first, everything else ascending. */
const NATURAL_DIR: Record<SortKey, 'asc' | 'desc'> = {
  games: 'asc',
  place: 'asc',
  district: 'asc',
  name: 'asc',
  day: 'asc',
  kills: 'desc',
}

function Chip({
  pressed,
  onClick,
  children,
  style,
  className = '',
}: {
  pressed: boolean
  onClick: () => void
  children: ReactNode
  style?: CSSProperties
  className?: string
}) {
  return (
    <button type="button" className={`chip ${className}`} aria-pressed={pressed} onClick={onClick} style={style}>
      {children}
    </button>
  )
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="filter-group">
      <legend>{label}</legend>
      <div className="filter-group__chips">{children}</div>
    </fieldset>
  )
}

export function TributesPage({ params }: { params: URLSearchParams }) {
  const query = useMemo(() => parseQuery(params), [params])
  const [search, setSearch] = useState(query.q)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const update = (patch: Partial<Query>) => replaceParams('/tributes', serializeQuery({ ...query, ...patch }))

  // Debounce typing into the URL.
  useEffect(() => {
    if (search === query.q) return
    const id = window.setTimeout(() => update({ q: search }), 160)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  const rows = useMemo(
    () => sortTributes(filterTributes(ALL_TRIBUTES, query), query.sort, query.dir),
    [query],
  )
  const active = activeFilterCount(query)

  const setSort = (key: SortKey) =>
    update(key === query.sort ? { dir: query.dir === 'asc' ? 'desc' : 'asc' } : { sort: key, dir: NATURAL_DIR[key] })

  // A key that changes whenever the result set changes, so cards re-ignite on each new filter.
  const resultKey = `${query.games}|${query.districts}|${query.outcomes}|${query.genders}|${query.named}|${query.film}|${query.q}|${query.sort}|${query.dir}`

  return (
    <Page className="tributes-page">
      <header className="page-head">
        <h1>Tributes</h1>
        <p>
          Every tribute the books and films let us identify, across the 10th, 50th, 74th and 75th Games. Unnamed tributes
          are listed by district.
        </p>
      </header>

      <div className="toolbar">
        <label className="search">
          <span className="visually-hidden">Search tributes</span>
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Search names, mentors, actors, causes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <label className="select">
          <span>Sort by</span>
          <select value={query.sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {(Object.keys(SORT_LABEL) as SortKey[]).map((k) => (
              <option key={k} value={k}>
                {SORT_LABEL[k]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="icon-button"
          onClick={() => update({ dir: query.dir === 'asc' ? 'desc' : 'asc' })}
          aria-label={query.dir === 'asc' ? 'Sorted ascending. Switch to descending' : 'Sorted descending. Switch to ascending'}
        >
          {query.dir === 'asc' ? '↑' : '↓'}
        </button>

        <div className="segmented" role="group" aria-label="View">
          <button type="button" aria-pressed={query.view === 'cards'} onClick={() => update({ view: 'cards' })}>
            Cards
          </button>
          <button type="button" aria-pressed={query.view === 'table'} onClick={() => update({ view: 'table' })}>
            Table
          </button>
        </div>

        <button
          type="button"
          className="filters-toggle"
          aria-expanded={filtersOpen}
          aria-controls="filters"
          onClick={() => setFiltersOpen((o) => !o)}
        >
          Filters{active ? ` (${active})` : ''}
        </button>
      </div>

      <div id="filters" className={`filters${filtersOpen ? ' is-open' : ''}`}>
        <FilterGroup label="Games">
          {GAMES.map((g) => (
            <Chip
              key={g.id}
              pressed={query.games.includes(g.id)}
              onClick={() => update({ games: toggle<GamesId>(query.games, g.id) })}
              style={{ '--d': g.accent } as CSSProperties}
            >
              {g.ordinal}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="District">
          {DISTRICTS.map((d) => (
            <Chip
              key={d.id}
              pressed={query.districts.includes(d.id)}
              onClick={() => update({ districts: toggle(query.districts, d.id) })}
              style={{ '--d': d.color } as CSSProperties}
              className="chip--district"
            >
              <span className="visually-hidden">District </span>
              {d.id}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Outcome">
          {OUTCOMES.map((o) => (
            <Chip
              key={o}
              pressed={query.outcomes.includes(o)}
              onClick={() => update({ outcomes: toggle<Outcome>(query.outcomes, o) })}
            >
              {OUTCOME_LABEL[o]}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="More">
          {(['F', 'M'] as Gender[]).map((g) => (
            <Chip key={g} pressed={query.genders.includes(g)} onClick={() => update({ genders: toggle(query.genders, g) })}>
              {GENDER_LABEL[g]}
            </Chip>
          ))}
          <Chip pressed={query.named} onClick={() => update({ named: !query.named })}>
            Named only
          </Chip>
          <Chip pressed={query.film} onClick={() => update({ film: !query.film })}>
            Has a film actor
          </Chip>
        </FilterGroup>
      </div>

      <div className="results-bar" aria-live="polite">
        <p>
          <span>
            Showing <strong>{rows.length}</strong> of {ALL_TRIBUTES.length}
          </span>
          {active > 0 && (
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setSearch('')
                replaceParams('/tributes', serializeQuery({ ...DEFAULT_QUERY, sort: query.sort, dir: query.dir, view: query.view }))
              }}
            >
              Clear filters
            </button>
          )}
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="empty">
          <p>No tribute matches all of those filters. Remove one, or clear them all to start again.</p>
        </div>
      ) : query.view === 'table' ? (
        <TributeTable rows={rows} sort={query.sort} dir={query.dir} onSort={setSort} />
      ) : (
        <div className="card-grid" key={resultKey}>
          {rows.map((t, i) => (
            <TributeCard key={t.id} t={t} index={i} />
          ))}
        </div>
      )}
    </Page>
  )
}
