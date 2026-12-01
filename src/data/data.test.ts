import { describe, expect, it } from 'vitest'
import { GAMES } from './games'
import { TRIBUTES } from './tributes'
import { TIDBITS } from './tidbits'
import { VICTORS } from './victors'
import { filterTributes, DEFAULT_QUERY, sortTributes, killCount, parseQuery, serializeQuery } from '../lib/tributes'

describe('tribute data', () => {
  it('has unique ids', () => {
    const ids = TRIBUTES.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has full rosters for the 10th, 74th and 75th', () => {
    for (const g of [10, 74, 75] as const) {
      const roster = TRIBUTES.filter((t) => t.games === g)
      expect(roster).toHaveLength(24)
      // Two tributes from every district.
      for (let d = 1; d <= 12; d++) expect(roster.filter((t) => t.district === d)).toHaveLength(2)
    }
  })

  it('names all 48 who entered the 50th arena, four per district', () => {
    const inArena = TRIBUTES.filter((t) => t.games === 50 && !t.replaced)
    expect(inArena).toHaveLength(48)
    for (let d = 1; d <= 12; d++) {
      const district = inArena.filter((t) => t.district === d)
      expect(district, `district ${d}`).toHaveLength(4)
      expect(district.filter((t) => t.gender === 'F'), `district ${d} girls`).toHaveLength(2)
    }
  })

  it('matches the book’s nightly counts for the 50th', () => {
    const inArena = TRIBUTES.filter((t) => t.games === 50 && !t.replaced && t.outcome === 'arena')
    const diedBy = (day: number) => inArena.filter((t) => t.day !== undefined && t.day <= day).length
    // District 5's four are split between day one and day four, so count them separately.
    const d5 = inArena.filter((t) => t.district === 5)
    expect(diedBy(1) + 2).toBe(20)
    expect(diedBy(2) + 2).toBe(22)
    expect(diedBy(4) + d5.length).toBe(38)
    expect(diedBy(5) + d5.length).toBe(43)
    expect(diedBy(6) + d5.length).toBe(45)
  })

  it('places every 24-tribute Games consistently', () => {
    for (const g of [10, 74] as const) {
      const roster = TRIBUTES.filter((t) => t.games === g)
      const covered = new Set<number>()
      for (const t of roster) {
        if (t.place) covered.add(t.place)
        if (t.placeRange) for (let p = t.placeRange[0]; p <= t.placeRange[1]; p++) covered.add(p)
      }
      // Every placement after the victor(s) is accounted for. The 74th had two victors, so it starts at 3rd.
      const first = g === 74 ? 3 : 2
      for (let p = first; p <= 24; p++) expect(covered.has(p), `${g}: ${p}`).toBe(true)
    }
  })

  it('places every 50th tribute from 2nd to 48th', () => {
    const covered = new Set<number>()
    for (const t of TRIBUTES.filter((x) => x.games === 50 && !x.replaced)) {
      if (t.place) covered.add(t.place)
      if (t.placeRange) for (let p = t.placeRange[0]; p <= t.placeRange[1]; p++) covered.add(p)
    }
    for (let p = 2; p <= 48; p++) expect(covered.has(p), `50th: ${p}`).toBe(true)
  })

  it('only credits kills to tributes in the same Games', () => {
    const byId = new Map(TRIBUTES.map((t) => [t.id, t]))
    for (const t of TRIBUTES) {
      for (const k of t.killerIds ?? []) {
        const killer = byId.get(k)
        expect(killer, `${t.id} → ${k}`).toBeDefined()
        expect(killer!.games).toBe(t.games)
      }
    }
  })

  it('gives every dead arena tribute a cause', () => {
    for (const t of TRIBUTES.filter((x) => x.outcome === 'arena' || x.outcome === 'pre-games')) {
      expect(t.cause, t.id).toBeTruthy()
    }
  })

  it('links victors to real tribute records', () => {
    const ids = new Set(TRIBUTES.map((t) => t.id))
    for (const v of VICTORS) if (v.tributeId) expect(ids.has(v.tributeId), v.id).toBe(true)
  })

  it('has unique tidbit ids, each with a source', () => {
    const ids = TIDBITS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    const tributeIds = new Set(TRIBUTES.map((t) => t.id))
    for (const t of TIDBITS) {
      expect(t.source, t.id).toBeTruthy()
      if (t.tributeId) expect(tributeIds.has(t.tributeId), t.id).toBe(true)
    }
  })

  it('has metadata for each documented Games', () => {
    expect(GAMES.map((g) => g.id)).toEqual([10, 50, 74, 75])
  })
})

describe('filtering and sorting', () => {
  it('filters by Games and district together', () => {
    const rows = filterTributes(TRIBUTES, { ...DEFAULT_QUERY, games: [74], districts: [12] })
    expect(rows.map((t) => t.name).sort()).toEqual(['Katniss Everdeen', 'Peeta Mellark'])
  })

  it('finds tributes by actor', () => {
    const rows = filterTributes(TRIBUTES, { ...DEFAULT_QUERY, q: 'claflin' })
    expect(rows.map((t) => t.name)).toEqual(['Finnick Odair'])
  })

  it('sorts by kills, most first', () => {
    const rows = sortTributes(TRIBUTES, 'kills', 'desc')
    expect(killCount(rows[0].id)).toBeGreaterThanOrEqual(killCount(rows[1].id))
    expect(rows[0].name).toBe('Katniss Everdeen')
  })

  it('round-trips the query through the URL', () => {
    const q = { ...DEFAULT_QUERY, games: [10, 75] as (10 | 75)[], districts: [3], named: true, q: 'axe', sort: 'day' as const, dir: 'desc' as const }
    expect(parseQuery(serializeQuery(q))).toEqual(q)
  })
})
