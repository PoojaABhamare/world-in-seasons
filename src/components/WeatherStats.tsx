import { motion } from 'framer-motion'
import type { SeasonDefinition } from '../data/seasons'

type Props = {
  season: SeasonDefinition
}

const cards = [
  { key: 'temp', label: 'Temperature', icon: '🌡️', field: 'tempRange' as const },
  { key: 'wind', label: 'Wind', icon: '💨', field: 'wind' as const },
  { key: 'hum', label: 'Humidity', icon: '💧', field: 'humidity' as const },
]

export function WeatherStats({ season }: Props) {
  return (
    <div className="flex flex-1 flex-col gap-3 min-h-0">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
        Typical conditions
      </p>
      <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
        {cards.map((c, i) => (
          <motion.div
            key={c.key}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="rounded-2xl border border-white/15 bg-white/10 p-4 text-left shadow-inner shadow-black/10 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-lg" aria-hidden>
                {c.icon}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                {c.label}
              </span>
            </div>
            <p className="mt-2 text-lg font-semibold tracking-tight text-white">
              {season[c.field]}
            </p>
          </motion.div>
        ))}
      </div>
      <motion.div
        key={season.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl border border-white/15 bg-gradient-to-br from-white/15 to-white/5 p-4 text-left backdrop-blur-xl"
      >
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
          Season note
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/90">{season.fact}</p>
      </motion.div>
    </div>
  )
}
