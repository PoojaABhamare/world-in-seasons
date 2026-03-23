export type SeasonId = 'summer' | 'spring' | 'fall' | 'winter'

export interface MapLayerConfig {
  url: string
  attribution: string
  subdomains?: string | string[]
  /** CSS class on wrapper for tile filters */
  moodClass: string
}

export interface SeasonDefinition {
  id: SeasonId
  label: string
  emoji: string
  tagline: string
  tempRange: string
  wind: string
  humidity: string
  fact: string
  selectorIdle: string
  selectorActive: string
  ringColor: string
  sceneGradient: string
  map: MapLayerConfig
}

export const SEASONS: SeasonDefinition[] = [
  {
    id: 'summer',
    label: 'Summer',
    emoji: '🌞',
    tagline: 'Golden hours & ocean breeze',
    tempRange: '24°C – 34°C',
    wind: '8–18 km/h',
    humidity: '55–70%',
    fact: 'The June solstice is the longest day of the year in the Northern Hemisphere—more time for golden-hour light.',
    selectorIdle:
      'bg-amber-500/15 text-amber-950 border-amber-400/30 hover:bg-amber-500/25',
    selectorActive:
      'bg-gradient-to-br from-amber-400 to-orange-500 text-amber-950 border-white/40 shadow-lg shadow-orange-500/25',
    ringColor: 'ring-amber-300/60',
    sceneGradient: 'from-amber-200 via-orange-300 to-sky-400',
    map: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains: 'abc',
      moodClass: 'map-mood-summer',
    },
  },
  {
    id: 'spring',
    label: 'Spring',
    emoji: '🌸',
    tagline: 'Bloom, renewal, soft air',
    tempRange: '12°C – 22°C',
    wind: '10–22 km/h',
    humidity: '45–65%',
    fact: 'Cherry trees can hold thousands of blossoms at once—each petal is a tiny parachute on the wind.',
    selectorIdle:
      'bg-pink-500/15 text-pink-950 border-pink-400/30 hover:bg-pink-500/25',
    selectorActive:
      'bg-gradient-to-br from-pink-300 via-fuchsia-200 to-emerald-300 text-pink-950 border-white/40 shadow-lg shadow-pink-400/20',
    ringColor: 'ring-pink-300/60',
    sceneGradient: 'from-pink-200 via-violet-200 to-emerald-200',
    map: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains: 'abc',
      moodClass: 'map-mood-spring',
    },
  },
  {
    id: 'fall',
    label: 'Fall',
    emoji: '🍂',
    tagline: 'Crisp air & amber light',
    tempRange: '8°C – 18°C',
    wind: '12–28 km/h',
    humidity: '40–60%',
    fact: 'Fall color comes from chlorophyll fading—yellow and orange pigments were there all along, just hidden.',
    selectorIdle:
      'bg-orange-900/20 text-amber-100 border-orange-700/40 hover:bg-orange-900/30',
    selectorActive:
      'bg-gradient-to-br from-amber-700 via-orange-800 to-red-900 text-amber-50 border-amber-400/40 shadow-lg shadow-orange-900/40',
    ringColor: 'ring-amber-500/50',
    sceneGradient: 'from-amber-900 via-orange-950 to-stone-900',
    map: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains: 'abc',
      moodClass: 'map-mood-fall',
    },
  },
  {
    id: 'winter',
    label: 'Winter',
    emoji: '❄️',
    tagline: 'Quiet skies & frost',
    tempRange: '-8°C – 6°C',
    wind: '14–32 km/h',
    humidity: '35–55%',
    fact: 'Snowflakes form as ice crystals bond in clouds—no two paths through the air are exactly the same.',
    selectorIdle:
      'bg-sky-900/30 text-sky-100 border-sky-600/35 hover:bg-sky-900/45',
    selectorActive:
      'bg-gradient-to-br from-slate-700 via-sky-800 to-indigo-950 text-sky-50 border-cyan-200/35 shadow-lg shadow-cyan-900/30',
    ringColor: 'ring-cyan-300/50',
    sceneGradient: 'from-slate-300 via-sky-200 to-indigo-300',
    map: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains: 'abc',
      moodClass: 'map-mood-winter',
    },
  },
]

export function getSeason(id: SeasonId): SeasonDefinition {
  const s = SEASONS.find((x) => x.id === id)
  if (!s) return SEASONS[0]
  return s
}
