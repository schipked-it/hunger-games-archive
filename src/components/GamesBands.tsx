import type { CSSProperties } from 'react'
import { GAMES } from '../data/games'
import { TRIBUTES } from '../data/tributes'
import { href } from '../lib/router'

/** The four Games we can see inside, as wide bands led by their numeral. */
export function GamesBands() {
  return (
    <ol className="games-bands">
      {GAMES.map((g) => {
        const known = TRIBUTES.filter((t) => t.games === g.id && !t.replaced).length
        return (
          <li key={g.id} style={{ '--accent': g.accent } as CSSProperties}>
            <a className="games-band" href={href(`/games/${g.id}`)}>
              <span className="games-band__numeral" aria-hidden="true">
                {g.roman}
              </span>
              <span className="games-band__body">
                <span className="games-band__title">
                  {g.title}
                  {g.quell && <span className="games-band__quell">{g.quell}</span>}
                </span>
                <span className="games-band__tagline">{g.tagline}</span>
                <span className="games-band__facts">
                  <span>
                    <strong>Victor</strong> {g.victor}
                  </span>
                  <span>
                    <strong>Told in</strong> {g.book.title} ({g.book.year})
                  </span>
                  <span>
                    <strong>On record</strong> {known} of {g.tributeCount} tributes
                  </span>
                </span>
              </span>
              <span className="games-band__go">Open the {g.ordinal}</span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}
