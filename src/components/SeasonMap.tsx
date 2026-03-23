import type { Feature, FeatureCollection } from 'geojson'
import L from 'leaflet'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { GeoJSON, MapContainer, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { SeasonDefinition, SeasonId } from '../data/seasons'
import { getCountrySeasonInsight } from '../data/countryInsights'
import {
  flagEmojiFromIso2,
  hemisphereFromFeature,
  localSeasonForFeature,
  type NeCountryProps,
  seasonLabel,
} from '../lib/geoSeason'
import {
  CountryInfoPanel,
  type CountryPanelModel,
} from './CountryInfoPanel'
import { MapSeasonParticles } from './MapSeasonParticles'

type Props = {
  season: SeasonDefinition
}

const GEO_URL = '/geo/ne_110m_admin_0_countries.geojson'
const MAP_CENTER: [number, number] = [20, 0]
const DEFAULT_ZOOM = 2.2

type CountryLayer = L.Polygon & { feature?: Feature | undefined }

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

function countryName(props: NeCountryProps): string {
  return props.ADMIN || props.NAME || 'Country'
}

function buildPanelModel(
  feature: Feature,
  northernSeason: SeasonId,
): CountryPanelModel | null {
  const props = (feature.properties ?? {}) as NeCountryProps
  const name = countryName(props)
  const iso3 = props.ISO_A3 && props.ISO_A3 !== '-99' ? props.ISO_A3 : undefined
  const flag = flagEmojiFromIso2(props.ISO_A2)
  const zone = hemisphereFromFeature(feature)
  const local = localSeasonForFeature(northernSeason, feature)
  const insight = getCountrySeasonInsight(iso3, name, local)
  const zoneLabel =
    zone === 'tropical'
      ? 'Near the equator — wet/dry seasons often matter more than temperature swings.'
      : zone === 'south'
        ? 'Southern Hemisphere — seasons are flipped vs. northern reference.'
        : 'Northern Hemisphere — seasons match the dashboard reference.'

  return {
    name,
    flag,
    localSeason: local,
    northernSeason,
    zoneLabel,
    weather: insight.weather,
    fact: insight.fact,
    places: insight.places,
  }
}

function updateLayerTooltip(layer: CountryLayer, northernSeason: SeasonId) {
  const f = layer.feature
  if (!f) return
  const props = (f.properties ?? {}) as NeCountryProps
  const name = countryName(props)
  const local = localSeasonForFeature(northernSeason, f)
  const label = seasonLabel(local)
  const html = `<div class="map-country-tt"><strong>${name}</strong><span class="map-country-tt-sub">${label}</span></div>`
  const t = layer.getTooltip()
  if (t) layer.setTooltipContent(html)
  else layer.bindTooltip(html, { sticky: true, direction: 'top', opacity: 1, className: 'season-country-tooltip' })
}

function MapFlyTo({ bounds }: { bounds: L.LatLngBounds | null }) {
  const map = useMap()
  useEffect(() => {
    if (!bounds?.isValid()) return
    map.flyToBounds(bounds, { padding: [40, 40], duration: 1.2, maxZoom: 6 })
  }, [bounds, map])
  return null
}

export function SeasonMap({ season }: Props) {
  const mounted = useIsClient()
  const m = season.map
  const northernSeason = season.id

  const [geoData, setGeoData] = useState<FeatureCollection | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [flyBounds, setFlyBounds] = useState<L.LatLngBounds | null>(null)
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null)
  const [panelOpen, setPanelOpen] = useState(false)

  const geoJsonRef = useRef<L.GeoJSON | null>(null)
  const selectedLayerRef = useRef<CountryLayer | null>(null)

  const panelModel = useMemo(
    () => (selectedFeature ? buildPanelModel(selectedFeature, northernSeason) : null),
    [selectedFeature, northernSeason],
  )

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(GEO_URL)
        if (!res.ok) throw new Error(String(res.status))
        const data = (await res.json()) as FeatureCollection
        if (!cancelled) setGeoData(data)
      } catch {
        if (!cancelled) setLoadError('Could not load country boundaries.')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const gj = geoJsonRef.current
    if (!gj) return
    gj.eachLayer((ly) => updateLayerTooltip(ly as CountryLayer, northernSeason))
  }, [northernSeason, geoData])

  const baseStyle = useMemo(
    () => ({
      color: 'rgba(255,255,255,0.42)',
      weight: 0.85,
      fillColor: '#020617',
      fillOpacity: 0.12,
    }),
    [],
  )

  const hoverStyle = useMemo(
    () => ({
      color: '#7dd3fc',
      weight: 2.4,
      fillColor: '#38bdf8',
      fillOpacity: 0.22,
      className: 'country-map-glow-hover',
    }),
    [],
  )

  const selectedStyle = useMemo(
    () => ({
      color: '#fef08a',
      weight: 3,
      fillColor: '#facc15',
      fillOpacity: 0.26,
      className: 'country-map-glow-selected',
    }),
    [],
  )

  const closePanel = useCallback(() => {
    setPanelOpen(false)
    if (selectedLayerRef.current && geoJsonRef.current) {
      geoJsonRef.current.resetStyle(selectedLayerRef.current)
      selectedLayerRef.current = null
    }
    window.setTimeout(() => setSelectedFeature(null), 380)
  }, [])

  const applySelection = useCallback(
    (feature: Feature, layer: CountryLayer) => {
      if (selectedLayerRef.current && selectedLayerRef.current !== layer && geoJsonRef.current) {
        geoJsonRef.current.resetStyle(selectedLayerRef.current)
      }
      selectedLayerRef.current = layer
      layer.setStyle(selectedStyle)
      layer.bringToFront()
      setSelectedFeature(feature)
      setPanelOpen(true)
      const b = layer.getBounds()
      if (b?.isValid()) setFlyBounds(b)
    },
    [selectedStyle],
  )

  const onEachFeature = useCallback(
    (feature: Feature, layer: L.Layer) => {
      const ly = layer as CountryLayer
      ;(ly as { feature: Feature }).feature = feature
      updateLayerTooltip(ly, northernSeason)
      ly.on({
        mouseover() {
          if (selectedLayerRef.current === ly) return
          ly.setStyle(hoverStyle)
          ly.bringToFront()
        },
        mouseout() {
          if (selectedLayerRef.current === ly) return
          geoJsonRef.current?.resetStyle(ly)
        },
        click() {
          applySelection(feature, ly)
        },
      })
    },
    [applySelection, hoverStyle, northernSeason],
  )

  const handleSurprise = useCallback(() => {
    const feats = geoData?.features
    if (!feats?.length || !geoJsonRef.current) return
    const f = feats[Math.floor(Math.random() * feats.length)]!
    let found: CountryLayer | null = null
    geoJsonRef.current.eachLayer((ly) => {
      if ((ly as CountryLayer).feature === f) found = ly as CountryLayer
    })
    if (found) applySelection(f, found)
    else {
      const gj = L.geoJSON(f)
      const b = gj.getBounds()
      if (b.isValid()) setFlyBounds(b)
      setSelectedFeature(f)
      setPanelOpen(true)
    }
  }, [applySelection, geoData])

  if (!mounted) {
    return (
      <div className="flex h-full min-h-[200px] w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-950/40 text-sm text-white/50 backdrop-blur-md">
        Loading map…
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="flex h-full min-h-[200px] w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-950/40 text-sm text-rose-200/90">
        {loadError}
      </div>
    )
  }

  return (
    <div
      className={`relative h-full min-h-[280px] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/30 ${m.moodClass}`}
    >
      <MapSeasonParticles season={northernSeason} />

      <div className="pointer-events-none absolute left-3 top-3 z-[700] flex max-w-[min(100%,220px)] flex-col gap-2 sm:left-4 sm:top-4">
        <div className="pointer-events-auto rounded-2xl border border-white/15 bg-slate-950/70 px-3 py-2 text-xs font-medium text-white/90 shadow-lg backdrop-blur-xl">
          <span className="mr-2">{season.emoji}</span>
          {season.label} · OpenStreetMap
        </div>
        <button
          type="button"
          onClick={handleSurprise}
          disabled={!geoData?.features.length}
          className="pointer-events-auto rounded-2xl border border-fuchsia-400/35 bg-fuchsia-950/50 px-3 py-2 text-left text-xs font-semibold text-fuchsia-100 shadow-lg backdrop-blur-xl transition hover:bg-fuchsia-900/55 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Surprise me ✈️
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 z-[700] sm:bottom-4 sm:left-4">
        <div className="pointer-events-none rounded-2xl border border-white/12 bg-slate-950/65 px-3 py-2 text-[10px] font-medium uppercase tracking-wider text-white/75 shadow-lg backdrop-blur-xl">
          <p className="mb-1.5 text-white/45">Season tint</p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['summer', '#fbbf24'],
                ['spring', '#4ade80'],
                ['fall', '#fb923c'],
                ['winter', '#94a3b8'],
              ] as const
            ).map(([id, c]) => (
              <span key={id} className="inline-flex items-center gap-1 normal-case tracking-normal text-white/85">
                <span className="h-2 w-2 rounded-full ring-1 ring-white/30" style={{ background: c }} />
                {seasonLabel(id)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <CountryInfoPanel open={panelOpen} data={panelModel} onClose={closePanel} />

      <MapContainer
        center={MAP_CENTER}
        zoom={DEFAULT_ZOOM}
        className="season-leaflet-map h-full w-full min-h-[260px] outline-none"
        scrollWheelZoom
        worldCopyJump
        minZoom={2}
        maxZoom={10}
      >
        <TileLayer
          url={m.url}
          attribution={m.attribution}
          {...(m.subdomains ? { subdomains: m.subdomains } : {})}
        />
        <MapFlyTo bounds={flyBounds} />
        {geoData && (
          <GeoJSON
            ref={geoJsonRef}
            data={geoData}
            style={() => baseStyle}
            onEachFeature={onEachFeature}
          />
        )}
      </MapContainer>
    </div>
  )
}
