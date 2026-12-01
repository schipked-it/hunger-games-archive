import { useEffect } from 'react'
import { Footer, Header, Page } from './components/Layout'
import { SparkLayer } from './components/SparkLayer'
import { TributeDrawerProvider } from './components/TributeDrawer'
import { GAMES_IDS, gamesById } from './data/games'
import type { GamesId } from './data/types'
import { href, useRoute } from './lib/router'
import { GamesIndex, GamesPage } from './pages/GamesPages'
import { Home } from './pages/Home'
import { TidbitsPage } from './pages/TidbitsPage'
import { TributesPage } from './pages/TributesPage'
import { VictorsPage } from './pages/VictorsPage'

const SITE = 'The Reaping Record'

function NotFound() {
  return (
    <Page className="not-found">
      <header className="page-head">
        <h1>Nothing here</h1>
        <p>That page isn’t in the record.</p>
        <p>
          <a className="button" href={href('/')}>
            Go to the start
          </a>
        </p>
      </header>
    </Page>
  )
}

export function App() {
  const { path, params } = useRoute()

  let page = <NotFound />
  let title = 'Not found'
  const gamesMatch = path.match(/^\/games\/(\d+)$/)
  if (path === '/') {
    page = <Home />
    title = ''
  } else if (path === '/games') {
    page = <GamesIndex />
    title = 'The Games'
  } else if (gamesMatch && (GAMES_IDS as number[]).includes(Number(gamesMatch[1]))) {
    const id = Number(gamesMatch[1]) as GamesId
    page = <GamesPage key={id} id={id} />
    title = gamesById(id).title
  } else if (path === '/tributes') {
    page = <TributesPage params={params} />
    title = 'Tributes'
  } else if (path === '/victors') {
    page = <VictorsPage />
    title = 'Victors'
  } else if (path === '/tidbits') {
    page = <TidbitsPage params={params} />
    title = 'Tidbits'
  }

  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE}: every known Hunger Games tribute`
  }, [title])

  return (
    <TributeDrawerProvider>
      <a className="skip-link" href="#main" onClick={(e) => {
        e.preventDefault()
        document.querySelector<HTMLElement>('main')?.focus()
      }}>
        Skip to content
      </a>
      <Header path={path} />
      {page}
      <Footer />
      <SparkLayer />
    </TributeDrawerProvider>
  )
}
