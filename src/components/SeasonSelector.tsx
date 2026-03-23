import { motion } from 'framer-motion'
import type { SeasonDefinition, SeasonId } from '../data/seasons'
import { SEASONS } from '../data/seasons'

type Props = {
  active: SeasonId
  onChange: (id: SeasonId) => void
}

export function SeasonSelector({ active, onChange }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
        Season
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {SEASONS.map((s: SeasonDefinition) => {
          const isOn = active === s.id
          return (
            <motion.button
              key={s.id}
              type="button"
              layout
              onClick={() => onChange(s.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className={[
                'relative flex flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-sm font-semibold backdrop-blur-md transition-shadow duration-300',
                isOn
                  ? `${s.selectorActive} ring-2 ${s.ringColor}`
                  : `${s.selectorIdle} ring-0`,
              ].join(' ')}
            >
              <span className="text-2xl leading-none" aria-hidden>
                {s.emoji}
              </span>
              <span className="text-xs font-bold tracking-tight">{s.label}</span>
              {isOn && (
                <motion.span
                  layoutId="season-pill"
                  className="absolute inset-0 -z-10 rounded-2xl bg-white/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
