import type { SeasonId } from './seasons'

export type CountrySeasonInsight = {
  weather: string
  fact: string
  places: string
}

const generic: Record<SeasonId, Omit<CountrySeasonInsight, never>> = {
  summer: {
    weather: 'Warm to hot days, higher UV, and more convective storms in many regions.',
    fact: 'Longer daylight shifts peak activity earlier—locals often plan hikes and markets for dawn or dusk.',
    places: 'Coasts, highland escapes, and cities with river or lake breezes tend to feel best.',
  },
  spring: {
    weather: 'Milder temperatures, shifting winds, and more changeable skies as seasons transition.',
    fact: 'Blooms and bird migration can move north (or south) week by week—timing varies sharply by latitude.',
    places: 'Parks, gardens, vineyards, and countryside trails shine as landscapes green up.',
  },
  fall: {
    weather: 'Cooler nights, steadier breezes, and drier air in many temperate climates.',
    fact: 'Harvest festivals and foliage peaks are hyper-local—elevation changes the calendar by weeks.',
    places: 'Forested highlands, wine regions, and historic towns with walkable centers.',
  },
  winter: {
    weather: 'Shorter days, colder averages, and more frontal systems in mid-latitudes.',
    fact: 'Cities often feel warmer than the countryside thanks to wind shelter and retained heat.',
    places: 'Snow belts for skiing, thermal springs, or bright coastal winters where storms break up.',
  },
}

type CuratedBySeason = Partial<Record<SeasonId, Partial<CountrySeasonInsight>>>

/** Curated ISO_A3 → per-season blurbs (optional fields fall back to generic). */
const curated: Record<string, CuratedBySeason> = {
  USA: {
    summer: {
      places: 'Pacific Northwest coast, Colorado high country, Maine islands, Lake Michigan beaches.',
      fact: 'Monsoon moisture spikes thunderstorms across the Southwest—afternoon skies can build fast.',
    },
  },
  CAN: {
    winter: {
      places: 'Banff/Jasper icefields, Quebec City winter carnival towns, Northern lights belts.',
      fact: 'Prairie chinooks can swing a day from bitter cold to shirt-sleeve sun in hours.',
    },
  },
  GBR: {
    spring: {
      places: 'Cotswolds villages, Edinburgh gardens, Pembrokeshire coast.',
      fact: 'Atlantic westerlies keep skies changeable—pack a light shell even on mild days.',
    },
  },
  FRA: {
    fall: {
      places: 'Loire châteaux, Alsace wine route, Provence markets after the summer rush.',
    },
  },
  DEU: {
    winter: {
      places: 'Black Forest spa towns, Bavarian alpine villages, Christmas markets in Nuremberg or Dresden.',
    },
  },
  JPN: {
    spring: {
      places: 'Kyoto temple gardens, Hirosaki castle park, Yoshino mountain slopes.',
      fact: 'Cherry front moves north about 25–30 km per day at peak—locals chase the “sakura line”.',
    },
    summer: {
      weather:
        'Humid summers with sticky nights; coastal sea breezes and mountain plateaus feel cooler.',
      places: 'Hokkaido flower fields, Okinawa reefs, Japanese Alps ridgelines.',
    },
  },
  AUS: {
    summer: {
      weather:
        'Hot, often dry inland; humid builds near the north; surf coasts catch cooling sea breezes.',
      places: 'Tasmania trails, southern ocean beaches at dawn, Blue Mountains lookouts.',
    },
    winter: {
      places: 'Uluru at mild temps, Great Barrier Reef calm season, Barossa cellar doors.',
    },
  },
  BRA: {
    summer: {
      places: 'Rio’s urban beaches before noon, Pantanal wildlife circuits, southern highlands.',
    },
    winter: {
      weather: 'Cooler, drier air in the south; Amazon stays warm and wet year-round.',
      places: 'Bonito springs, Minas Gerais historic towns, northeast coast trade-wind season.',
    },
  },
  IND: {
    summer: {
      weather: 'Pre-monsoon heat builds; coasts and hills feel milder than interior plains.',
      places: 'Western Ghats hill stations, Andaman beaches at sunrise, Ladakh before peak season.',
    },
  },
  ZAF: {
    summer: {
      places: 'Garden Route drives, Drakensberg escarpment, Cape Winelands evenings.',
    },
  },
  KEN: {
    winter: {
      fact: 'Dry “long rains” gap often means crisp mornings on the Mara—great for wildlife clarity.',
      places: 'Maasai Mara conservancies, Amboseli Kilimanjaro views, Lamu old town breezes.',
    },
  },
  ARG: {
    summer: {
      places: 'Patagonia trekking season, Mendoza vineyards, Atlantic surf towns.',
    },
  },
  ITA: {
    fall: {
      places: 'Tuscany cypress roads, Dolomite larch color, Sicily’s late-season sea.',
    },
  },
  ESP: {
    summer: {
      weather: 'Interior heat can be intense; coasts and islands lean on sea breezes.',
      places: 'Basque coast hikes, Pyrenees cols, Canary Islands trade-wind microclimates.',
    },
  },
  CHN: {
    spring: {
      places: 'Yangtze river towns blooming, Guilin karst mists, Beijing temple pear blossoms.',
    },
  },
  MEX: {
    winter: {
      places: 'Oaxaca valleys, Yucatán cenotes, Baja whale-watching coasts.',
    },
  },
} satisfies Record<string, CuratedBySeason>

export function getCountrySeasonInsight(
  iso3: string | undefined,
  name: string,
  localSeason: SeasonId,
): CountrySeasonInsight {
  const g = generic[localSeason]
  const row = iso3 ? curated[iso3]?.[localSeason] : undefined
  return {
    weather: row?.weather ?? g.weather,
    fact: row?.fact ?? g.fact.replace('locals', `people in ${name}`),
    places: row?.places ?? g.places,
  }
}
