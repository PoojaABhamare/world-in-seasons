import { motion } from 'framer-motion'
import { useState } from 'react'
import { SeasonMap } from './components/SeasonMap'
import { SeasonScene } from './components/SeasonScene'
import { SeasonSelector } from './components/SeasonSelector'
import { WeatherStats } from './components/WeatherStats'
import type { SeasonId } from './data/seasons'
import { getSeason } from './data/seasons'

function App() {
  const [seasonId, setSeasonId] = useState<SeasonId>('summer')
  const season = getSeason(seasonId)

  return (
    <div className="flex min-h-svh flex-col bg-slate-950 text-white">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        <motion.aside
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full shrink-0 flex-col gap-5 border-b border-white/10 bg-slate-950/80 p-5 backdrop-blur-2xl lg:w-[min(100%,380px)] lg:border-b-0 lg:border-r xl:w-[420px]"
        >
          <header className="text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/45">
              Atmosphere
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Seasonal weather
            </h1>
            <motion.p
              key={season.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-2 max-w-sm text-sm leading-relaxed text-white/65"
            >
              {season.tagline}
            </motion.p>
          </header>
          <SeasonSelector active={seasonId} onChange={setSeasonId} />
          <WeatherStats season={season} />
        </motion.aside>

        <main className="relative flex min-h-[min(100%,420px)] flex-1 flex-col gap-3 p-4 sm:min-h-0 sm:gap-4 sm:p-6">
          <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-52">
            <SeasonScene season={seasonId} />
          </div>
          <section
            className="relative min-h-0 flex-1"
            aria-label="Interactive world map"
          >
            <SeasonMap season={season} />
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
