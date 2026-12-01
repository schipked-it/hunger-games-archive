import { TRIBUTES } from '../data/tributes'
import type { Gender, GamesId, Outcome, Tribute } from '../data/types'

export const OUTCOMES: Outcome[] = ['victor', 'arena', 'pre-games', 'rescued', 'captured']

export const OUTCOME_LABEL: Record<Outcome, string> = {
  victor: 'Victor',
  arena: 'Died in the arena',
  'pre-games': 'Died before the Games',
  rescued: 'Escaped the arena',
  captured: 'Taken by the Capitol',
}

export const GENDER_LABEL: Record<Gender, string> = {
  F: 'Female',
  M: 'Male',
  unknown: 'Not stated',
}

const byId = new Map(TRIBUTES.map((t) => [t.id, t]))

export function tributeById(id: string): Tribute | undefined {
  return byId.get(id)
}

/** Tribute ids each tribute is credited with killing. */
const killMap = new Map<string, string[]>()
for (const t of TRIBUTES) {
  for (const k of t.killerIds ?? []) {
    const list = killMap.get(k) ?? []
    list.push(t.id)
    killMap.set(k, list)
  }
}

export function killsOf(id: string): Tribute[] {
  return (killMap.get(id) ?? []).map((k) => byId.get(k)).filter((t): t is Tribute => !!t)
}

export function killCount(id: string): number {
  return killMap.get(id)?.length ?? 0
}

export function isDead(t: Tribute): boolean {
  return t.outcome === 'arena' || t.outcome === 'pre-games'
}

export function displayName(t: Tribute): string {
  if (t.name) return t.name
  if (t.nickname) return t.nickname
  if (t.label) return t.label
  const who = t.gender === 'F' ? 'girl' : t.gender === 'M' ? 'boy' : 'tribute'
  return `District ${t.district} ${who}`
}

/** A second line for unnamed or nicknamed tributes, so they can still be placed. */
export function nameNote(t: Tribute): string | undefined {
  if (t.name) return undefined
  if (t.nickname) return 'Nickname; never named'
  return 'Never named'
}

export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

export function placementLabel(t: Tribute): string {
  if (t.place) return ordinal(t.place)
  if (t.placeRange) return `${ordinal(t.placeRange[0])}–${ordinal(t.placeRange[1])}`
  if (t.outcome === 'rescued' || t.outcome === 'captured') return 'Survived'
  return 'Unknown'
}

/** Lower is better. Survivors of the 75th sit between victor and second. */
export function placeSortValue(t: Tribute): number {
  if (t.place) return t.place
  if (t.placeRange) return (t.placeRange[0] + t.placeRange[1]) / 2
  if (t.outcome === 'rescued' || t.outcome === 'captured') return 1.5
  return 999
}

// ── Filtering and sorting ─────────────────────────────────────────────────────────

export type SortKey = 'games' | 'place' | 'district' | 'name' | 'day' | 'kills'
export type SortDir = 'asc' | 'desc'
export type View = 'cards' | 'table'

export interface Query {
  games: GamesId[]
  districts: number[]
  outcomes: Outcome[]
  genders: Gender[]
  named: boolean
  film: boolean
  q: string
  sort: SortKey
  dir: SortDir
  view: View
}

export const DEFAULT_QUERY: Query = {
  games: [],
  districts: [],
  outcomes: [],
  genders: [],
  named: false,
  film: false,
  q: '',
  sort: 'games',
  dir: 'asc',
  view: 'cards',
}

export const SORT_LABEL: Record<SortKey, string> = {
  games: 'Games, then placement',
  place: 'Placement',
  district: 'District',
  name: 'Name',
  day: 'Day of death',
  kills: 'Kills',
}

const list = (s: string | null) => (s ? s.split(',').filter(Boolean) : [])

export function parseQuery(params: URLSearchParams): Query {
  const sort = params.get('sort') as SortKey | null
  return {
    games: list(params.get('games'))
      .map(Number)
      .filter((n): n is GamesId => [10, 50, 74, 75].includes(n)),
    districts: list(params.get('d'))
      .map(Number)
      .filter((n) => n >= 1 && n <= 12),
    outcomes: list(params.get('o')).filter((o): o is Outcome => (OUTCOMES as string[]).includes(o)),
    genders: list(params.get('g')).filter((g): g is Gender => ['F', 'M', 'unknown'].includes(g)),
    named: params.get('named') === '1',
    film: params.get('film') === '1',
    q: params.get('q') ?? '',
    sort: sort && sort in SORT_LABEL ? sort : DEFAULT_QUERY.sort,
    dir: params.get('dir') === 'desc' ? 'desc' : 'asc',
    view: params.get('view') === 'table' ? 'table' : 'cards',
  }
}

export function serializeQuery(q: Query): URLSearchParams {
  const p = new URLSearchParams()
  if (q.games.length) p.set('games', q.games.join(','))
  if (q.districts.length) p.set('d', q.districts.join(','))
  if (q.outcomes.length) p.set('o', q.outcomes.join(','))
  if (q.genders.length) p.set('g', q.genders.join(','))
  if (q.named) p.set('named', '1')
  if (q.film) p.set('film', '1')
  if (q.q) p.set('q', q.q)
  if (q.sort !== DEFAULT_QUERY.sort) p.set('sort', q.sort)
  if (q.dir !== DEFAULT_QUERY.dir) p.set('dir', q.dir)
  if (q.view !== DEFAULT_QUERY.view) p.set('view', q.view)
  return p
}

export function activeFilterCount(q: Query): number {
  return (
    q.games.length +
    q.districts.length +
    q.outcomes.length +
    q.genders.length +
    (q.named ? 1 : 0) +
    (q.film ? 1 : 0) +
    (q.q ? 1 : 0)
  )
}

function haystack(t: Tribute): string {
  return [
    displayName(t),
    t.nickname,
    t.label,
    `district ${t.district}`,
    `${t.games}th`,
    t.mentor,
    t.actor,
    t.killer,
    t.cause,
    t.alliance,
    t.bio,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
}

export function filterTributes(all: Tribute[], q: Query): Tribute[] {
  const needle = q.q.trim().toLowerCase()
  return all.filter((t) => {
    if (q.games.length && !q.games.includes(t.games)) return false
    if (q.districts.length && !q.districts.includes(t.district)) return false
    if (q.outcomes.length && !q.outcomes.includes(t.outcome)) return false
    if (q.genders.length && !q.genders.includes(t.gender)) return false
    if (q.named && !t.name) return false
    if (q.film && !t.actor) return false
    if (needle && !haystack(t).includes(needle)) return false
    return true
  })
}

export function sortTributes(list: Tribute[], key: SortKey, dir: SortDir): Tribute[] {
  const m = dir === 'asc' ? 1 : -1
  const byPlace = (a: Tribute, b: Tribute) => placeSortValue(a) - placeSortValue(b)
  const byGames = (a: Tribute, b: Tribute) => a.games - b.games
  const byDistrict = (a: Tribute, b: Tribute) => a.district - b.district
  const byName = (a: Tribute, b: Tribute) => displayName(a).localeCompare(displayName(b))

  const cmp: Record<SortKey, (a: Tribute, b: Tribute) => number> = {
    games: (a, b) => m * byGames(a, b) || byPlace(a, b) || byDistrict(a, b),
    place: (a, b) => m * byPlace(a, b) || byGames(a, b) || byDistrict(a, b),
    district: (a, b) => m * byDistrict(a, b) || byGames(a, b) || byPlace(a, b),
    name: (a, b) => m * byName(a, b) || byGames(a, b),
    day: (a, b) => {
      // Tributes with no recorded day of death always sink to the bottom.
      const da = a.day ?? null
      const db = b.day ?? null
      if (da === null && db === null) return byGames(a, b) || byPlace(a, b)
      if (da === null) return 1
      if (db === null) return -1
      return m * (da - db) || byGames(a, b) || byPlace(a, b)
    },
    kills: (a, b) => m * (killCount(a.id) - killCount(b.id)) || byGames(a, b) || byPlace(a, b),
  }
  return [...list].sort(cmp[key])
}

export const ALL_TRIBUTES = TRIBUTES
