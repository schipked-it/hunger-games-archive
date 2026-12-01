import { useEffect, useState } from 'react'

export interface Route {
  path: string
  params: URLSearchParams
}

function readHash(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, search = ''] = raw.split('?')
  return { path: path || '/', params: new URLSearchParams(search) }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(readHash)
  useEffect(() => {
    let lastPath = readHash().path
    const onChange = () => {
      const next = readHash()
      // Scroll to the top on page changes, but not when only filters change.
      if (next.path !== lastPath) window.scrollTo({ top: 0 })
      lastPath = next.path
      setRoute(next)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function href(path: string, params?: URLSearchParams): string {
  const qs = params?.toString()
  return `#${path}${qs ? `?${qs}` : ''}`
}

/** Update the query string without adding a history entry for every keystroke. */
export function replaceParams(path: string, params: URLSearchParams) {
  const next = href(path, params)
  if (window.location.hash === next) return
  window.history.replaceState(null, '', next)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
