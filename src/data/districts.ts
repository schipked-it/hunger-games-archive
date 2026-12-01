export interface District {
  id: number
  industry: string
  color: string
}

/**
 * Each district gets an accent drawn from what it produces.
 * These are this site's own picks, chosen to read clearly on the dark background.
 */
export const DISTRICTS: District[] = [
  { id: 1, industry: 'Luxury goods', color: '#c9a3f2' },
  { id: 2, industry: 'Masonry and Peacekeepers', color: '#aab6c6' },
  { id: 3, industry: 'Technology', color: '#4fcbe2' },
  { id: 4, industry: 'Fishing', color: '#35b3a6' },
  { id: 5, industry: 'Power', color: '#f2d64a' },
  { id: 6, industry: 'Transportation', color: '#d0814f' },
  { id: 7, industry: 'Lumber', color: '#74b85e' },
  { id: 8, industry: 'Textiles', color: '#e8679a' },
  { id: 9, industry: 'Grain', color: '#e3c287' },
  { id: 10, industry: 'Livestock', color: '#c09068' },
  { id: 11, industry: 'Agriculture', color: '#a5d256' },
  { id: 12, industry: 'Coal mining', color: '#ff7a3d' },
]

export function district(id: number): District {
  const d = DISTRICTS[id - 1]
  if (!d) throw new Error(`Unknown district ${id}`)
  return d
}
