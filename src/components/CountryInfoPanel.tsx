import { motion } from 'framer-motion'
import type { SeasonId } from '../data/seasons'
import { getSeason } from '../data/seasons'

export type CountryPanelModel = {
  name: string
  flag: string
  localSeason: SeasonId
  northernSeason: SeasonId
  zoneLabel: string
  weather: string
  fact: string
  places: string
}

type Props = {
  open: boolean
  data: CountryPanelModel | null
  onClose: () => void
}

export function CountryInfoPanel({ open, data, onClose }: Props) {
  if (!data) return null

  const local = getSeason(data.localSeason)
  const north = getSeason(data.northernSeason)

  return (
    <motion.aside
      initial={false}
      animate={{
        x: open ? 0 : '110%',
        opacity: open ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
      className="pointer-events-auto absolute bottom-3 right-3 top-3 z-[800] flex w-[min(100%,340px)] flex-col sm:w-[min(100%,380px)]"
      style={{ pointerEvents: open ? 'auto' : 'none' }}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-slate-950/92 shadow-2xl shadow-black/50 backdrop-blur-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Country
            </p>
            <p className="mt-1 flex items-center gap-2 text-xl font-semibold tracking-tight text-white">
              <span className="text-3xl leading-none" aria-hidden>
                {data.flag}
              </span>
              {data.name}
            </p>
            <p className="mt-1 text-xs text-white/55">{data.zoneLabel}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 transition hover:bg-white/15"
          >
            Close
          </button>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 text-sm leading-relaxed text-white/85">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
              Season here now
            </p>
            <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-white">
              <span aria-hidden>{local.emoji}</span>
              {local.label}
            </p>
            <p className="mt-2 text-xs text-white/60">
              Your dashboard season is <span className="text-white/80">{north.label}</span> in the
              Northern Hemisphere reference; we flip it automatically across the equator.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
              Typical weather this season
            </p>
            <p className="mt-2 text-white/88">{data.weather}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
              Fun travel note
            </p>
            <p className="mt-2 text-white/88">{data.fact}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
              Great places this season
            </p>
            <p className="mt-2 text-white/88">{data.places}</p>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
