import { EmberField } from '../components/EmberField'
import { GamesBands } from '../components/GamesBands'
import { Page } from '../components/Layout'
import { ReapingGrid } from '../components/ReapingGrid'
import { VictorStrip } from '../components/VictorStrip'
import { TIDBITS } from '../data/tidbits'
import { TRIBUTES } from '../data/tributes'
import { VICTORS } from '../data/victors'
import { href } from '../lib/router'

export function Home() {
  return (
    <Page className="home">
      <section className="hero">
        <EmberField />
        <div className="hero__inner">
          <h1 className="hero__title">1,824 children were reaped.</h1>
          <p className="hero__lede">
            Across seventy-five Hunger Games, the books and films let us identify only a handful. This is every one of
            them: who they were, how far they got, and how it ended.
          </p>
          <p className="hero__actions">
            <a className="button button--fire" href={href('/tributes')}>
              Browse all {TRIBUTES.length} tributes
            </a>
            <a className="button" href={href('/games')}>
              Explore the Games
            </a>
          </p>
          <ReapingGrid />
        </div>
      </section>

      <section className="section" aria-labelledby="games-h">
        <header className="section__head">
          <h2 id="games-h">Four Games, seen from inside</h2>
          <p>Only four Games are told in full. Each one changed what came after.</p>
        </header>
        <GamesBands />
      </section>

      <section className="section" aria-labelledby="tidbits-h">
        <header className="section__head">
          <h2 id="tidbits-h">The Games in passing</h2>
          <p>
            The other seventy-one Games live in asides: a tape rewatched, a year remembered. {TIDBITS.length} of them are
            collected in Tidbits.
          </p>
        </header>
        <ul className="tidbit-teasers">
          {['annie-70', 'wiress-49', 'frozen'].map((id) => {
            const t = TIDBITS.find((x) => x.id === id)!
            return (
              <li key={id}>
                <a href={href('/tidbits', t.games ? new URLSearchParams({ g: String(t.games) }) : undefined)}>
                  <span className="tidbit-teasers__when">{t.games ? `The ${t.approx ? '≈' : ''}${t.games}th` : 'Year unknown'}</span>
                  <span className="tidbit-teasers__title">{t.title}</span>
                  <span className="tidbit-teasers__text">{t.text}</span>
                </a>
              </li>
            )
          })}
        </ul>
        <p className="section__more">
          <a className="button" href={href('/tidbits')}>
            Read all the tidbits
          </a>
        </p>
      </section>

      <section className="section" aria-labelledby="victors-h">
        <header className="section__head">
          <h2 id="victors-h">The victors we know</h2>
          <p>
            {VICTORS.length} victors are named or described. Most never say how they won, and only some can be placed in
            a year.
          </p>
        </header>
        <VictorStrip />
        <p className="section__more">
          <a className="button" href={href('/victors')}>
            See every victor
          </a>
        </p>
      </section>
    </Page>
  )
}
