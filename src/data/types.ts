export type GamesId = 10 | 50 | 74 | 75

export type Gender = 'F' | 'M' | 'unknown'

/** How a tribute's Games ended for them. */
export type Outcome = 'victor' | 'arena' | 'pre-games' | 'rescued' | 'captured'

export interface Tribute {
  id: string
  games: GamesId
  /** The district the tribute represented. */
  district: number
  gender: Gender
  /** Canon name, when the books or films give one. */
  name?: string
  /** A nickname used in the text, e.g. "Foxface". */
  nickname?: string
  /** Shown instead of "District N girl/boy" for unnamed adult tributes. */
  label?: string
  age?: number
  ageNote?: string
  outcome: Outcome
  /** Exact final placement (1 = victor). */
  place?: number
  /** Placement band when the exact order isn't known, e.g. bloodbath deaths. */
  placeRange?: [number, number]
  /** Arena day of death. */
  day?: number
  cause?: string
  /** Who or what killed them, in words. */
  killer?: string
  /** Tributes credited with the kill, used to count kills. */
  killerIds?: string[]
  mentor?: string
  alliance?: string
  trainingScore?: number
  /** Film actor, where credited. */
  actor?: string
  /** For returning victors in the 75th: the Games they first won. */
  wonGames?: string
  /** True when this person was reaped but someone else took their place in the arena. */
  replaced?: boolean
  bio: string
  /** Book vs film differences, uncertainties. */
  note?: string
}

export interface TimelineEntry {
  when: string
  what: string
}

export interface GamesInfo {
  id: GamesId
  ordinal: string
  roman: string
  title: string
  quell?: string
  tagline: string
  book: { title: string; year: number }
  film: { title: string; year: number; director: string; released: string }
  tributeCount: number
  victor: string
  headGamemaker: string
  host: string
  twist?: string
  summary: string[]
  arena: string[]
  hazards: { name: string; detail: string }[]
  stats: { value: string; label: string }[]
  timeline: TimelineEntry[]
  filmNote?: string
  accent: string
}

export interface Victor {
  id: string
  name: string
  district: number
  /** Games number won, when known. */
  games?: number
  /** True when the Games number is a widely used estimate rather than stated outright. */
  approx?: boolean
  /** Where the Games number comes from, when it isn't the books themselves. */
  numberSource?: string
  how: string
  later?: string
  /** Matching tribute record, if one exists. */
  tributeId?: string
}
