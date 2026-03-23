import type { Feature, Geometry } from 'geojson'
import type { SeasonId } from '../data/seasons'
import { getSeason } from '../data/seasons'

export type NeCountryProps = {
  ADMIN?: string
  NAME?: string
  ISO_A2?: string
  ISO_A3?: string
  LABEL_X?: number
  LABEL_Y?: number
}

export function flipSeasonForSouthernHemisphere(season: SeasonId): SeasonId {
  const m: Record<SeasonId, SeasonId> = {
    summer: 'winter',
    winter: 'summer',
    spring: 'fall',
    fall: 'spring',
  }
  return m[season]
}

/** Rough centroid from outer rings — good enough for hemisphere checks. */
export function centroidFromGeometry(geometry: Geometry): [number, number] | null {
  const points: number[][] = []
  if (geometry.type === 'Polygon') {
    const ring = geometry.coordinates[0]
    if (ring) for (const pt of ring) points.push(pt as number[])
  } else if (geometry.type === 'MultiPolygon') {
    for (const polygon of geometry.coordinates) {
      const ring = polygon[0]
      if (ring) for (const pt of ring) points.push(pt as number[])
    }
  } else {
    return null
  }
  if (points.length === 0) return null
  let sx = 0
  let sy = 0
  for (const [x, y] of points) {
    sx += x
    sy += y
  }
  return [sx / points.length, sy / points.length]
}

export function hemisphereFromFeature(feature: Feature): 'north' | 'south' | 'tropical' {
  const p = feature.properties as NeCountryProps | null
  if (p?.LABEL_Y != null && Number.isFinite(p.LABEL_Y)) {
    const lat = p.LABEL_Y
    if (lat > 12) return 'north'
    if (lat < -12) return 'south'
    return 'tropical'
  }
  const c = feature.geometry ? centroidFromGeometry(feature.geometry) : null
  if (!c) return 'north'
  const lat = c[1]
  if (lat > 12) return 'north'
  if (lat < -12) return 'south'
  return 'tropical'
}

export function localSeasonForFeature(
  northernSeason: SeasonId,
  feature: Feature,
): SeasonId {
  const zone = hemisphereFromFeature(feature)
  if (zone === 'south') return flipSeasonForSouthernHemisphere(northernSeason)
  return northernSeason
}

export function seasonLabel(id: SeasonId): string {
  return getSeason(id).label
}

export function flagEmojiFromIso2(iso2: string | undefined): string {
  if (!iso2 || iso2 === '-99' || iso2.length !== 2) return '🌍'
  const a = 0x1f1e6
  const up = iso2.toUpperCase()
  const c0 = up.codePointAt(0)
  const c1 = up.codePointAt(1)
  if (!c0 || !c1 || c0 < 65 || c0 > 90 || c1 < 65 || c1 > 90) return '🌍'
  return String.fromCodePoint(a + (c0 - 65), a + (c1 - 65))
}
