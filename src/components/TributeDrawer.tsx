import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { district } from '../data/districts'
import { gamesById } from '../data/games'
import { TRIBUTES } from '../data/tributes'
import { VICTORS } from '../data/victors'
import type { Tribute } from '../data/types'
import { href } from '../lib/router'
import {
  displayName,
  GENDER_LABEL,
  isDead,
  killsOf,
  nameNote,
  ordinal,
  placementLabel,
  tributeById,
} from '../lib/tributes'
import { DrawerContext } from './drawer-context'
import { DistrictTag, Flame, OutcomeMark } from './marks'

export function TributeDrawerProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null)
  const open = useCallback((next: string) => setId(next), [])
  return (
    <DrawerContext.Provider value={{ open }}>
      {children}
      <TributeDrawer id={id} onClose={() => setId(null)} onOpen={open} />
    </DrawerContext.Provider>
  )
}

function TributeDrawer({ id, onClose, onOpen }: { id: string | null; onClose: () => void; onOpen: (id: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const t = id ? tributeById(id) : undefined

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (t && !dlg.open) {
      dlg.showModal()
      document.documentElement.classList.add('has-modal')
    }
  }, [t])

  const close = useCallback(() => {
    const dlg = ref.current
    if (!dlg?.open) return
    setClosing(true)
    window.setTimeout(() => {
      dlg.close()
      setClosing(false)
      document.documentElement.classList.remove('has-modal')
      onClose()
    }, 180)
  }, [onClose])

  // Close when the route changes underneath us (e.g. following a Games link).
  useEffect(() => {
    const onHash = () => close()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [close])

  return (
    <dialog
      ref={ref}
      className={`drawer${closing ? ' is-closing' : ''}`}
      aria-labelledby="drawer-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        // Clicking the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) close()
      }}
      style={t ? ({ '--d': district(t.district).color } as CSSProperties) : undefined}
    >
      {t && <DrawerBody key={t.id} t={t} onClose={close} onOpen={onOpen} />}
    </dialog>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function DrawerBody({ t, onClose, onOpen }: { t: Tribute; onClose: () => void; onOpen: (id: string) => void }) {
  const games = gamesById(t.games)
  const kills = killsOf(t.id)
  const dead = isDead(t)
  const killers = (t.killerIds ?? []).map((k) => tributeById(k)).filter((x): x is Tribute => !!x)
  const otherRecords = t.name ? TRIBUTES.filter((x) => x.name === t.name && x.id !== t.id) : []
  // Victors (and returning victors in the 75th) carry the story of how they won.
  const victor = VICTORS.find((v) => v.tributeId === t.id || (t.name && v.name === t.name) || (t.label && v.name === t.label))
  const showWin = victor && (t.outcome === 'victor' || t.wonGames || t.games === 75)

  return (
    <div className={`drawer__panel${dead ? ' is-fallen' : ''}${t.outcome === 'victor' ? ' is-victor' : ''}`}>
      {dead && <span className="drawer__cannon" aria-hidden="true" />}
      <header className="drawer__head">
        <DistrictTag id={t.district} />
        <a className="drawer__games" href={href(`/games/${t.games}`)}>
          {games.title}
        </a>
        <button type="button" className="drawer__close" onClick={onClose} autoFocus>
          Close
        </button>
      </header>

      <h2 id="drawer-title" className="drawer__name">
        {t.outcome === 'victor' && <Flame size={26} tone="gold" live />}
        {displayName(t)}
      </h2>
      {nameNote(t) && <p className="drawer__namenote">{nameNote(t)}</p>}

      <p className="drawer__status">
        <OutcomeMark outcome={t.outcome} />
        <span>{placementLabel(t)}</span>
        {t.day && <span>Day {t.day}</span>}
      </p>

      <p className="drawer__bio">{t.bio}</p>

      <dl className="facts">
        {t.cause && <Fact label="How it ended">{t.cause}</Fact>}
        {t.killer && (
          <Fact label="Killed by">
            {killers.length ? (
              <>
                {killers.map((k, i) => (
                  <span key={k.id}>
                    {i > 0 && ' and '}
                    <button type="button" className="link-button" onClick={() => onOpen(k.id)}>
                      {displayName(k)}
                    </button>
                  </span>
                ))}
                {/\(/.test(t.killer) && <span className="muted"> {t.killer.slice(t.killer.indexOf('('))}</span>}
              </>
            ) : (
              t.killer
            )}
          </Fact>
        )}
        {kills.length > 0 && (
          <Fact label={kills.length === 1 ? 'Kill' : `Kills (${kills.length})`}>
            <ul className="kill-list">
              {kills.map((k) => (
                <li key={k.id}>
                  <button type="button" className="link-button" onClick={() => onOpen(k.id)}>
                    {displayName(k)}
                  </button>
                  <span className="muted">, District {k.district}</span>
                </li>
              ))}
            </ul>
          </Fact>
        )}
        <Fact label="District">
          {t.district}, {district(t.district).industry.toLowerCase()}
        </Fact>
        <Fact label="Gender">{GENDER_LABEL[t.gender]}</Fact>
        {t.age && <Fact label="Age">{t.ageNote ?? t.age}</Fact>}
        {t.wonGames && <Fact label="First won">{/^\d/.test(t.wonGames) ? `The ${t.wonGames}` : t.wonGames}</Fact>}
        {showWin && (
          <Fact label={t.outcome === 'victor' ? 'How they won' : 'How they first won'}>{victor.how}</Fact>
        )}
        {t.mentor && <Fact label="Mentor">{t.mentor}</Fact>}
        {t.alliance && <Fact label="Allies">{t.alliance}</Fact>}
        {t.trainingScore !== undefined && <Fact label="Training score">{t.trainingScore}</Fact>}
        {t.actor && <Fact label="Played by">{t.actor}</Fact>}
        <Fact label="Source">
          {games.book.title} ({games.book.year})
        </Fact>
      </dl>

      {t.note && <p className="drawer__note">{t.note}</p>}

      {otherRecords.length > 0 && (
        <p className="drawer__also">
          Also in{' '}
          {otherRecords.map((o, i) => (
            <span key={o.id}>
              {i > 0 && ', '}
              <button type="button" className="link-button" onClick={() => onOpen(o.id)}>
                the {ordinal(o.games)} Games
              </button>
            </span>
          ))}
          .
        </p>
      )}
    </div>
  )
}
