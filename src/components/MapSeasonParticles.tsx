import type { CSSProperties } from 'react'
import type { SeasonId } from '../data/seasons'

const PETALS = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 9) * 0.65}s`,
  duration: `${11 + (i % 5)}s`,
  sway: `${-36 + (i % 7) * 11}px`,
  scale: 0.45 + (i % 4) * 0.11,
}))

const LEAVES = Array.from({ length: 32 }, (_, i) => ({
  left: `${(i * 41) % 98}%`,
  delay: `${(i % 11) * 0.5}s`,
  duration: `${8 + (i % 6)}s`,
  drift: `${-55 + (i % 9) * 13}px`,
  hue: ['#c2410c', '#b45309', '#ca8a04', '#991b1b', '#ea580c'][i % 5],
}))

const SNOW = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 23) % 100}%`,
  delay: `${(i % 12) * 0.38}s`,
  duration: `${7 + (i % 8)}s`,
  wind: `${-18 + (i % 10) * 4}px`,
  size: 2 + (i % 4),
}))

type Props = {
  season: SeasonId
}

/**
 * Full-bleed particles with blend modes so motion reads as part of the map surface.
 * pointer-events-none so Leaflet keeps pan/zoom and GeoJSON hit-testing.
 */
export function MapSeasonParticles({ season }: Props) {
  return (
    <div
      className="map-particle-layer pointer-events-none absolute inset-0 z-[620] overflow-hidden mix-blend-soft-light"
      aria-hidden
    >
      {season === 'summer' && (
        <>
          <div
            className="pointer-events-none absolute -right-[20%] -top-[25%] h-[70%] w-[70%] rounded-full bg-amber-300/25 blur-3xl"
            style={{ animation: 'map-sun-glow 6s ease-in-out infinite' }}
          />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[85%] w-[55%] -translate-x-1/2 opacity-50"
            style={{
              background:
                'linear-gradient(185deg, rgba(255,237,180,0.35) 0%, rgba(255,255,255,0.08) 42%, transparent 72%)',
              animation: 'map-shimmer 9s ease-in-out infinite',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              background:
                'repeating-linear-gradient(105deg, transparent 0 18px, rgba(255,255,255,0.12) 18px 19px)',
              animation: 'map-shimmer 14s linear infinite reverse',
            }}
          />
        </>
      )}
      {season === 'spring' &&
        PETALS.map((p, i) => (
          <span
            key={i}
            className="pointer-events-none absolute top-0 block rounded-full bg-gradient-to-br from-pink-200/90 to-rose-300/90 opacity-75 shadow-sm"
            style={
              {
                left: p.left,
                width: `${9 * p.scale}px`,
                height: `${6 * p.scale}px`,
                animation: `map-petal-drift ${p.duration} linear infinite`,
                animationDelay: p.delay,
                '--sway': p.sway,
              } as CSSProperties
            }
          />
        ))}
      {season === 'fall' &&
        LEAVES.map((leaf, i) => (
          <span
            key={i}
            className="pointer-events-none absolute top-0 block h-3 w-4 rounded-sm opacity-85"
            style={
              {
                left: leaf.left,
                background: `linear-gradient(135deg, ${leaf.hue}, #451a03)`,
                animation: `map-leaf-drift ${leaf.duration} linear infinite`,
                animationDelay: leaf.delay,
                '--drift': leaf.drift,
                borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
              } as CSSProperties
            }
          />
        ))}
      {season === 'winter' &&
        SNOW.map((s, i) => (
          <span
            key={i}
            className="pointer-events-none absolute top-0 rounded-full bg-white/90 shadow-[0_0_5px_rgba(255,255,255,0.85)]"
            style={
              {
                left: s.left,
                width: s.size,
                height: s.size,
                animation: `map-snow-drift ${s.duration} linear infinite`,
                animationDelay: s.delay,
                '--wind': s.wind,
                opacity: 0.8,
              } as CSSProperties
            }
          />
        ))}
    </div>
  )
}
