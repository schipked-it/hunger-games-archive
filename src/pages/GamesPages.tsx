import type { CSSProperties } from 'react'
import { ArenaClock } from '../components/ArenaClock'
import { EmberField } from '../components/EmberField'
import { GamesBands } from '../components/GamesBands'
import { Page } from '../components/Layout'
import { useTributeDrawer } from '../components/drawer-context'
import { DistrictTag, Flame } from '../components/marks'
import { district } from '../data/districts'
import { GAMES, gamesById } from '../data/games'
import { TRIBUTES } from '../data/tributes'
import { TIDBITS } from '../data/tidbits'
import type { GamesId, Tribute } from '../data/types'
import { href } from '../lib/router'
import { displayName, isDead, nameNote, placeSortValue, placementLabel } from '../lib/tributes'

export function GamesIndex() {
  return (
    <Page className="games-index">
      <header className="page-head">
        <h1>The Games</h1>
        <p>
          Seventy-five Hunger Games were held before the war ended them. Four are told from the inside; the rest survive
          only as a victor’s name, or not at all.
        </p>
      </header>
      <GamesBands />
      <section className="section" aria-labelledby="others-h">
        <header className="section__head">
          <h2 id="others-h">The other seventy-one</h2>
          <p>
            Everything else is in passing: a tape rewatched, a year remembered, a victor’s story told over a drink.{' '}
            {TIDBITS.length} of those moments are collected in Tidbits.
          </p>
        </header>
        <a className="button button--fire" href={href('/tidbits')}>
          Read the tidbits
        </a>
      </section>
    </Page>
  )
}

export function GamesPage({ id }: { id: GamesId }) {
  const g = gamesById(id)
  const roster = TRIBUTES.filter((t) => t.games === id)
  const inArena = roster.filter((t) => !t.replaced)
  const unnamed = g.tributeCount - inArena.length
  const idx = GAMES.findIndex((x) => x.id === id)
  const prev = GAMES[idx - 1]
  const next = GAMES[idx + 1]

  // Death order: first to fall at the top, the victor at the foot.
  const fallen = [...roster].sort((a, b) => placeSortValue(b) - placeSortValue(a))
  const ordered = fallen.filter((t) => placeSortValue(t) < 999)
  const unplaced = fallen.filter((t) => placeSortValue(t) === 999)

  return (
    <Page className="games-page">
      <section className="games-hero" style={{ '--accent': g.accent } as CSSProperties}>
        <EmberField density={0.6} />
        <div className="games-hero__inner">
          <p className="games-hero__crumb">
            <a href={href('/games')}>The Games</a>
          </p>
          <span className="games-hero__numeral" aria-hidden="true">
            {g.roman}
          </span>
          <h1 className="games-hero__title">{g.title}</h1>
          {g.quell && <p className="games-hero__quell">{g.quell}</p>}
          <p className="games-hero__tagline">{g.tagline}</p>
          <dl className="games-hero__meta">
            <div>
              <dt>Victor</dt>
              <dd>{g.victor}</dd>
            </div>
            <div>
              <dt>Head Gamemaker</dt>
              <dd>{g.headGamemaker}</dd>
            </div>
            <div>
              <dt>Host</dt>
              <dd>{g.host}</dd>
            </div>
            <div>
              <dt>Book</dt>
              <dd>
                {g.book.title} ({g.book.year})
              </dd>
            </div>
            <div>
              <dt>Film</dt>
              <dd>
                {g.film.title}, directed by {g.film.director}, released {g.film.released}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="games-body" style={{ '--accent': g.accent } as CSSProperties}>
        <ul className="stat-row">
          {g.stats.map((s) => (
            <li key={s.label}>
              <span className="stat-row__value">{s.value}</span>
              <span className="stat-row__label">{s.label}</span>
            </li>
          ))}
        </ul>

        <section className="prose-block">
          {g.twist && (
            <p className="twist">
              <strong>The Quell twist.</strong> {g.twist}
            </p>
          )}
          {g.summary.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </section>

        <div className="games-columns">
          <section aria-labelledby="arena-h">
            <h2 id="arena-h">The arena</h2>
            <ul className="arena-list">
              {g.arena.map((a) => (
                <li key={a.slice(0, 24)}>{a}</li>
              ))}
            </ul>
            <h3>{id === 75 ? 'The clock, hour by hour' : 'What could kill you'}</h3>
            {id === 75 ? (
              <ArenaClock hazards={g.hazards} />
            ) : (
              <dl className="hazards">
                {g.hazards.map((h) => (
                  <div key={h.name}>
                    <dt>{h.name}</dt>
                    <dd>{h.detail}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          <section aria-labelledby="timeline-h">
            <h2 id="timeline-h">How it unfolded</h2>
            <ol className="timeline">
              {g.timeline.map((e) => (
                <li key={e.when}>
                  <span className="timeline__when">{e.when}</span>
                  <span className="timeline__what">{e.what}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section aria-labelledby="fallen-h" className="fallen">
          <header className="fallen__head">
            <h2 id="fallen-h">In the order they fell</h2>
            <p>
              {unnamed > 0
                ? `${inArena.length} of the ${g.tributeCount} tributes can be identified. The other ${unnamed} are never named.`
                : `All ${g.tributeCount} tributes, first to die at the top. Tied placements died together or in an unknown order.`}
            </p>
            <a className="button" href={href('/tributes', new URLSearchParams({ games: String(id) }))}>
              Filter and sort these tributes
            </a>
          </header>
          <ol className="fallen-list">
            {ordered.map((t) => (
              <FallenRow key={t.id} t={t} />
            ))}
          </ol>
          {unplaced.length > 0 && (
            <>
              <h3 className="fallen__sub">Placement not recorded</h3>
              <ol className="fallen-list">
                {unplaced.map((t) => (
                  <FallenRow key={t.id} t={t} />
                ))}
              </ol>
            </>
          )}
        </section>

        {g.filmNote && (
          <aside className="film-note">
            <h2>Book and film</h2>
            <p>{g.filmNote}</p>
          </aside>
        )}

        <nav className="games-pager" aria-label="Other Games">
          {prev ? (
            <a href={href(`/games/${prev.id}`)}>
              <span>Earlier</span>
              {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={href(`/games/${next.id}`)} className="is-next">
              <span>Later</span>
              {next.title}
            </a>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </Page>
  )
}

function FallenRow({ t }: { t: Tribute }) {
  const { open } = useTributeDrawer()
  const dead = isDead(t)
  return (
    <li
      className={`fallen-row${dead ? ' is-fallen' : ''}${t.outcome === 'victor' ? ' is-victor' : ''}`}
      style={{ '--d': district(t.district).color } as CSSProperties}
    >
      <button type="button" onClick={() => open(t.id)} aria-haspopup="dialog">
        <span className="fallen-row__place">{placementLabel(t)}</span>
        <span className="fallen-row__who">
          <span className="fallen-row__name">
            {t.outcome === 'victor' && <Flame size={14} tone="gold" live />}
            {displayName(t)}
            {nameNote(t) && <span className="fallen-row__note">{nameNote(t)}</span>}
          </span>
          <span className="fallen-row__cause">
            {t.cause ?? (t.outcome === 'victor' ? 'Victor.' : t.outcome === 'rescued' ? 'Lifted out by District 13.' : 'Taken by the Capitol.')}
          </span>
        </span>
        <span className="fallen-row__side">
          <DistrictTag id={t.district} size="sm" />
          {t.day && <span className="fallen-row__day">Day {t.day}</span>}
        </span>
      </button>
    </li>
  )
}
