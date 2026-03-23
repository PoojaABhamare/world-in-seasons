import { AnimatePresence, motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import type { SeasonId } from '../data/seasons'

type Props = {
  season: SeasonId
}

const PETALS = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 9) * 0.7}s`,
  duration: `${9 + (i % 5)}s`,
  sway: `${-30 + (i % 7) * 10}px`,
  scale: 0.5 + (i % 4) * 0.12,
}))

const LEAVES = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 41) % 98}%`,
  delay: `${(i % 11) * 0.55}s`,
  duration: `${7 + (i % 6)}s`,
  drift: `${-50 + (i % 9) * 12}px`,
  hue: ['#c2410c', '#b45309', '#ca8a04', '#991b1b', '#ea580c'][i % 5],
}))

const SNOW = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 23) % 100}%`,
  delay: `${(i % 12) * 0.4}s`,
  duration: `${6 + (i % 8)}s`,
  wind: `${-15 + (i % 10) * 4}px`,
  size: 2 + (i % 4),
}))

function SummerScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[min(55vw,420px)] w-[min(55vw,420px)] rounded-full bg-yellow-300/35 blur-3xl"
        style={{ animation: 'sun-glow 5s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[10%] h-28 w-28 -translate-x-1/2 rounded-full bg-gradient-to-br from-yellow-200 to-amber-400 shadow-[0_0_80px_rgba(251,191,36,0.85)]"
        style={{ animation: 'sun-pulse 6s ease-in-out infinite' }}
      />
      {/* Palm silhouettes */}
      <div className="pointer-events-none absolute bottom-[18%] left-[6%] flex gap-10 opacity-90 sm:left-[10%] sm:gap-16">
        <div className="flex flex-col items-center">
          <span className="text-6xl drop-shadow-lg sm:text-7xl" aria-hidden>
            🌴
          </span>
          <div className="h-16 w-3 rounded-full bg-gradient-to-b from-amber-900/80 to-amber-950/90" />
        </div>
        <div className="mt-8 flex flex-col items-center scale-x-[-1]">
          <span className="text-5xl drop-shadow-lg sm:text-6xl" aria-hidden>
            🌴
          </span>
          <div className="h-12 w-2.5 rounded-full bg-gradient-to-b from-amber-900/70 to-amber-950/85" />
        </div>
      </div>
      {/* Ocean + waves */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-sky-500/90 via-sky-600 to-indigo-900">
        <div
          className="absolute -top-6 left-0 h-12 w-[200%] opacity-80"
          style={{
            background:
              'repeating-linear-gradient(90deg, transparent 0 40px, rgba(255,255,255,0.12) 40px 80px)',
            borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
            animation: 'wave-shift 12s linear infinite',
          }}
        />
        <div
          className="absolute -top-3 left-0 h-10 w-[200%] opacity-50"
          style={{
            background:
              'repeating-linear-gradient(90deg, transparent 0 50px, rgba(255,255,255,0.2) 50px 100px)',
            borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
            animation: 'wave-shift 18s linear infinite reverse',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/40 to-transparent" />
      </div>
      <div className="pointer-events-none absolute bottom-[36%] left-1/2 h-16 w-[min(70%,420px)] -translate-x-1/2 rounded-full bg-amber-200/25 blur-2xl" />
    </div>
  )
}

function SpringScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-center gap-6 pb-6 opacity-95">
        {[
          { c: 'from-pink-500 to-rose-400', stem: 'h-16' },
          { c: 'from-violet-500 to-fuchsia-400', stem: 'h-20' },
          { c: 'from-emerald-500 to-teal-400', stem: 'h-14' },
        ].map((t, i) => (
          <div
            key={i}
            className="flex flex-col items-center"
            style={{
              animation: `tulip-sway ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <div
              className={`h-10 w-10 rounded-b-full rounded-t-[2.5rem] bg-gradient-to-b ${t.c} shadow-lg shadow-pink-500/20`}
            />
            <div className={`w-1 ${t.stem} rounded-full bg-emerald-800/70`} />
          </div>
        ))}
      </div>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="pointer-events-none absolute top-0 block rounded-full bg-gradient-to-br from-pink-200 to-rose-300 opacity-80 shadow-sm"
          style={
            {
              left: p.left,
              width: `${10 * p.scale}px`,
              height: `${7 * p.scale}px`,
              animation: `petal-fall ${p.duration} linear infinite`,
              animationDelay: p.delay,
              '--sway': p.sway,
            } as CSSProperties
          }
        />
      ))}
      <div className="pointer-events-none absolute left-[12%] top-[18%] text-5xl opacity-40 blur-[1px] sm:text-6xl">
        🌸
      </div>
      <div className="pointer-events-none absolute right-[14%] top-[26%] text-4xl opacity-35 sm:text-5xl">
        🌷
      </div>
    </div>
  )
}

function FallScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.12),transparent_50%)]" />
      {LEAVES.map((leaf, i) => (
        <span
          key={i}
          className="pointer-events-none absolute top-0 block h-3 w-4 rounded-sm opacity-90"
          style={
            {
              left: leaf.left,
              background: `linear-gradient(135deg, ${leaf.hue}, #451a03)`,
              animation: `leaf-fall ${leaf.duration} linear infinite`,
              animationDelay: leaf.delay,
              '--drift': leaf.drift,
              borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

function WinterScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.35),transparent_55%)]" />
      {SNOW.map((s, i) => (
        <span
          key={i}
          className="pointer-events-none absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]"
          style={
            {
              left: s.left,
              width: s.size,
              height: s.size,
              animation: `snow-fall ${s.duration} linear infinite`,
              animationDelay: s.delay,
              '--wind': s.wind,
              opacity: 0.85,
            } as CSSProperties
          }
        />
      ))}
      <div
        className="pointer-events-none absolute left-1/2 top-[14%] text-6xl opacity-30 sm:text-7xl"
        style={{ animation: 'snow-twinkle 4s ease-in-out infinite' }}
        aria-hidden
      >
        ✦
      </div>
    </div>
  )
}

const gradients: Record<SeasonId, string> = {
  summer: 'bg-gradient-to-br from-amber-200 via-orange-300 to-sky-500',
  spring: 'bg-gradient-to-br from-pink-200 via-violet-200 to-emerald-200',
  fall: 'bg-gradient-to-br from-amber-900 via-orange-950 to-stone-950',
  winter: 'bg-gradient-to-br from-slate-200 via-sky-100 to-indigo-200',
}

export function SeasonScene({ season }: Props) {
  return (
    <div className="relative h-full min-h-0 w-full overflow-hidden rounded-3xl border border-white/20 shadow-2xl shadow-black/20">
      <AnimatePresence mode="wait">
        <motion.div
          key={season}
          role="img"
          aria-label={`${season} atmosphere`}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-0 ${gradients[season]}`}
        >
          {season === 'summer' && <SummerScene />}
          {season === 'spring' && <SpringScene />}
          {season === 'fall' && <FallScene />}
          {season === 'winter' && <WinterScene />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
