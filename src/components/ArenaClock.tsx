import { useState } from 'react'

interface Hazard {
  name: string
  detail: string
}

/** Hour (1–12) a hazard name like "3 o’clock" refers to. */
const hourOf = (name: string) => Number(name.match(/^(\d+)/)?.[1] ?? 0)

function wedge(hour: number, r1: number, r2: number): string {
  // 12 o'clock wedge spans 0°–30° clockwise from straight up, and so on.
  const start = ((hour % 12) * 30 - 90) * (Math.PI / 180)
  const end = start + (30 * Math.PI) / 180
  const p = (r: number, a: number) => `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`
  return `M ${p(r1, start)} L ${p(r2, start)} A ${r2} ${r2} 0 0 1 ${p(r2, end)} L ${p(r1, end)} A ${r1} ${r1} 0 0 0 ${p(r1, start)} Z`
}

/** The 75th arena as a clock face: each wedge turns deadly in its hour. */
export function ArenaClock({ hazards }: { hazards: Hazard[] }) {
  const [hot, setHot] = useState<number | null>(null)
  const byHour = new Map(hazards.map((h) => [hourOf(h.name), h]))

  return (
    <div className="arena-clock">
      <svg viewBox="0 0 200 200" role="img" aria-label="The 75th arena as a clock, with a hazard in most wedges">
        <circle cx="100" cy="100" r="96" className="arena-clock__rim" />
        {Array.from({ length: 12 }, (_, i) => {
          const hour = i === 0 ? 12 : i
          const known = byHour.has(hour)
          return (
            <path
              key={hour}
              d={wedge(hour, 34, 92)}
              className={`arena-clock__wedge${known ? ' is-known' : ''}${hot === hour ? ' is-hot' : ''}`}
            />
          )
        })}
        {/* Saltwater and the Cornucopia island at the centre. */}
        <circle cx="100" cy="100" r="32" className="arena-clock__water" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 - 90) * (Math.PI / 180)
          return (
            <line
              key={i}
              x1={100 + 9 * Math.cos(a)}
              y1={100 + 9 * Math.sin(a)}
              x2={100 + 32 * Math.cos(a)}
              y2={100 + 32 * Math.sin(a)}
              className="arena-clock__spoke"
            />
          )
        })}
        <circle cx="100" cy="100" r="8" className="arena-clock__island" />
        {Array.from({ length: 12 }, (_, i) => {
          const hour = i === 0 ? 12 : i
          const a = (hour * 30 - 90 + 15) * (Math.PI / 180)
          return (
            <text key={hour} x={100 + 64 * Math.cos(a)} y={100 + 64 * Math.sin(a)} className="arena-clock__num">
              {hour}
            </text>
          )
        })}
      </svg>
      <dl className="hazards hazards--clock">
        {hazards.map((h) => {
          const hour = hourOf(h.name)
          return (
            <div
              key={h.name}
              onMouseEnter={() => setHot(hour)}
              onMouseLeave={() => setHot(null)}
              className={hot === hour ? 'is-hot' : ''}
            >
              <dt>{h.name}</dt>
              <dd>{h.detail}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
