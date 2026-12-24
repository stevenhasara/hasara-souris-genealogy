import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Compass,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  Route,
  Search,
  User,
  ZoomIn
} from 'lucide-react';
import { PLACES, PLACES_BY_ID, REGION_PRESETS, ROUTE_ARCS } from '../data/places';
import { ARTIFACTS_BY_ID } from '../data/artifacts';
import { PEOPLE_BY_ID } from '../data/people';
import { LINEAGE_STYLES } from '../utils/lineage';

interface PlacesViewProps {
  initialPlaceId: string | null;
  onSelectPerson: (personId: string) => void;
  onOpenArtifact: (artifactId: string) => void;
}

/**
 * Generates a smooth quadratic Bezier arc of [lat, lng] coordinates between two points
 * so migration & WWII flight/POW paths curve elegantly across the Leaflet map.
 */
function buildCurvedLatLngs(
  from: [number, number],
  to: [number, number],
  curveOffset = 3,
  steps = 36
): [number, number][] {
  const [lat1, lng1] = from;
  const [lat2, lng2] = to;
  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;
  const dLat = lat2 - lat1;
  const dLng = lng2 - lng1;
  const dist = Math.hypot(dLat, dLng) || 1;
  // Perpendicular vector for nice curve
  const ctrlLat = midLat + (-dLng / dist) * curveOffset;
  const ctrlLng = midLng + (dLat / dist) * curveOffset * 0.45;

  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const lat = inv * inv * lat1 + 2 * inv * t * ctrlLat + t * t * lat2;
    const lng = inv * inv * lng1 + 2 * inv * t * ctrlLng + t * t * lng2;
    pts.push([lat, lng]);
  }
  return pts;
}

const TILE_STYLES = {
  archival: {
    label: 'Archival Canvas',
    layers: [
      {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 16
      },
      {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        attribution: '',
        maxZoom: 16
      }
    ]
  },
  atlas: {
    label: 'Historic Atlas',
    layers: [
      {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri &mdash; National Geographic, Esri, DeLorme, NAVTEQ',
        maxZoom: 16
      }
    ]
  },
  street: {
    label: 'OpenStreetMap',
    layers: [
      {
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
      }
    ]
  }
} as const;

export const PlacesView: React.FC<PlacesViewProps> = ({
  initialPlaceId,
  onSelectPerson,
  onOpenArtifact
}) => {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(initialPlaceId ?? 'gary-in');
  const [tileStyle, setTileStyle] = useState<'archival' | 'atlas' | 'street'>('archival');
  const [activeRegion, setActiveRegion] = useState<string>('world');
  const [eventFilter, setEventFilter] = useState('');
  const [enabledArcs, setEnabledArcs] = useState<Record<string, boolean>>({
    'hasara-migration': true,
    'souris-migration': true,
    'wwii-pow': true
  });

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.LayerGroup | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (initialPlaceId && PLACES_BY_ID[initialPlaceId]) {
      setSelectedPlaceId(initialPlaceId);
      const pl = PLACES_BY_ID[initialPlaceId];
      if (mapRef.current) {
        mapRef.current.flyTo([pl.lat, pl.lng], pl.id === 'gary-in' ? 8 : 6, { duration: 0.85 });
      }
    }
  }, [initialPlaceId]);

  const selectedPlace = PLACES_BY_ID[selectedPlaceId] ?? PLACES[6];

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: [42, -28],
      zoom: 3,
      minZoom: 2,
      maxZoom: 16,
      zoomControl: true,
      // Disable aggressive scroll wheel capture so vertical page scrolling stays silky native!
      scrollWheelZoom: false
    });

    routeLayerRef.current = L.layerGroup().addTo(map);
    markerLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    if (initialPlaceId && PLACES_BY_ID[initialPlaceId]) {
      const pl = PLACES_BY_ID[initialPlaceId];
      map.setView([pl.lat, pl.lng], pl.id === 'gary-in' ? 8 : 6);
    }

    // Ensure Leaflet measures container cleanly after layout paint
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markerLayerRef.current = null;
      routeLayerRef.current = null;
    };
  }, []);

  // Update tile style (multi-layer archival basemap with zero API keys required)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = TILE_STYLES[tileStyle];
    const group = L.layerGroup();
    cfg.layers.forEach((layerCfg) => {
      L.tileLayer(layerCfg.url, {
        attribution: layerCfg.attribution,
        maxZoom: layerCfg.maxZoom
      }).addTo(group);
    });
    group.addTo(map);
    tileLayerRef.current = group;
  }, [tileStyle]);

  // Render toggleable curved migration & WWII route arcs
  useEffect(() => {
    const layer = routeLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    ROUTE_ARCS.forEach((arc) => {
      if (!enabledArcs[arc.id]) return;
      arc.segments.forEach((seg) => {
        const from = PLACES_BY_ID[seg.fromPlaceId];
        const to = PLACES_BY_ID[seg.toPlaceId];
        if (!from || !to) return;

        const pts = buildCurvedLatLngs(
          [from.lat, from.lng],
          [to.lat, to.lng],
          seg.curveOffset ?? 3
        );

        const line = L.polyline(pts, {
          color: arc.color,
          weight: 2.6,
          opacity: 0.78,
          dashArray: arc.dashArray ?? '6 6',
          lineCap: 'round'
        });
        line.bindTooltip(`${arc.label}: ${seg.label}`, {
          sticky: true,
          className: 'archival-tooltip'
        });
        line.addTo(layer);
      });
    });
  }, [enabledArcs]);

  // Render custom numbered circular archival markers for all 13 verified locations
  useEffect(() => {
    const layer = markerLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    PLACES.forEach((place) => {
      const isSelected = place.id === selectedPlaceId;
      const bgHex = LINEAGE_STYLES[place.lineage].hex;

      const icon = L.divIcon({
        className: 'archival-marker-wrap',
        html: `<div class="archival-marker ${isSelected ? 'is-selected' : ''}" style="background-color: ${bgHex};">${place.number}</div>`,
        iconSize: isSelected ? [36, 36] : [30, 30],
        iconAnchor: isSelected ? [18, 18] : [15, 15]
      });

      const marker = L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: isSelected ? 500 : place.number
      });

      marker.bindTooltip(
        `<div style="font-weight:600;">${place.number}. ${place.shortName}</div><div style="font-size:11px;color:#665E52;">${place.dateSpan}</div>`,
        {
          direction: 'top',
          offset: [0, -14],
          className: 'archival-tooltip'
        }
      );

      marker.on('click', () => {
        setSelectedPlaceId(place.id);
        setActiveRegion('');
        mapRef.current?.flyTo([place.lat, place.lng], Math.max(mapRef.current.getZoom(), 6), {
          duration: 0.85
        });
      });

      marker.addTo(layer);
    });
  }, [selectedPlaceId]);

  const handleSelectPlace = (placeId: string, zoomLevel = 6) => {
    setSelectedPlaceId(placeId);
    setActiveRegion('');
    const pl = PLACES_BY_ID[placeId];
    if (pl && mapRef.current) {
      mapRef.current.flyTo([pl.lat, pl.lng], zoomLevel, { duration: 0.85 });
    }
  };

  const handleRegionPreset = (presetId: string) => {
    const preset = REGION_PRESETS.find((r) => r.id === presetId);
    if (!preset || !mapRef.current) return;
    setActiveRegion(presetId);
    mapRef.current.flyTo(preset.center, preset.zoom, { duration: 0.9 });
  };

  const toggleArc = (arcId: string) => {
    setEnabledArcs((prev) => ({ ...prev, [arcId]: !prev[arcId] }));
  };

  const filteredPlaceEvents = useMemo(() => {
    const q = eventFilter.trim().toLowerCase();
    if (!q) return selectedPlace.events;
    return selectedPlace.events.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.personName.toLowerCase().includes(q) ||
        ev.year.toLowerCase().includes(q)
    );
  }, [selectedPlace, eventFilter]);

  const linkedPeople = selectedPlace.personIds
    .map((id) => PEOPLE_BY_ID[id])
    .filter(Boolean);
  const linkedArtifacts = selectedPlace.artifactIds
    .map((id) => ARTIFACTS_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
      {/* Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 border-b border-stone pb-5 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-hasara">
            Interactive Cartographic Atlas · 13 Verified Locations
          </div>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Places, Migrations &amp; WWII POW Route
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-sepia">
            Explore every documented stop across Slovakia, Greece, Belgium, Texas, Pennsylvania, Gary, England, Denmark, Poland, Germany, and Florida.
          </p>
        </div>

        {/* Map Tile Style Toggle */}
        <div className="inline-flex flex-wrap self-start rounded-full border border-stone bg-parchment-card p-1 shadow-sm md:self-auto">
          {(['archival', 'atlas', 'street'] as const).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setTileStyle(style)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                tileStyle === style ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{TILE_STYLES[style].label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar: Region Quick-Zoom Presets + Toggleable Route Arcs */}
      <div className="mb-5 flex flex-col justify-between gap-3 rounded-2xl border border-stone bg-parchment-card p-3.5 shadow-sm xl:flex-row xl:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-sepia">
            <Compass className="h-3.5 w-3.5 text-hasara" />
            Zoom Region:
          </span>
          {REGION_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleRegionPreset(preset.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                activeRegion === preset.id
                  ? 'border-ink bg-ink text-parchment'
                  : 'border-stone bg-parchment text-sepia hover:border-stone-dark hover:text-ink'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-sepia">
            <Route className="h-3.5 w-3.5" />
            Routes:
          </span>
          {ROUTE_ARCS.map((arc) => {
            const on = !!enabledArcs[arc.id];
            return (
              <button
                key={arc.id}
                type="button"
                onClick={() => toggleArc(arc.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                  on
                    ? 'border-stone-dark bg-parchment text-ink shadow-sm'
                    : 'border-stone/70 bg-parchment-deep/50 text-sepia/70 line-through'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: on ? arc.color : '#B8B0A4' }}
                />
                <span>{arc.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map + Floating-Style Archival Detail Drawer (inspired by frame4_places.jpg!) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Real Leaflet Map */}
        <div className="relative overflow-hidden rounded-3xl border border-stone bg-parchment-card shadow-archival lg:col-span-7 xl:col-span-8">
          <div
            ref={mapContainerRef}
            className="h-[380px] w-full sm:h-[490px] lg:h-[600px]"
            aria-label="Interactive Leaflet world map of Hasara and Souris family places"
          />
          <div className="border-t border-stone/70 bg-parchment/90 px-4 py-2 font-mono text-[10px] text-sepia">
            Use map +/- buttons or click any numbered marker to fly · Page vertical scroll remains unrestricted
          </div>
        </div>

        {/* Right Archival Place Detail Card (matching frame4_places.jpg right sheet) */}
        <aside className="flex max-h-[640px] flex-col overflow-hidden rounded-3xl border border-stone bg-parchment-card shadow-archival lg:col-span-5 xl:col-span-4">
          <div
            className="h-1.5 w-full shrink-0"
            style={{ backgroundColor: LINEAGE_STYLES[selectedPlace.lineage].hex }}
          />
          <div className="shrink-0 border-b border-stone/80 px-5 pb-4 pt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sepia">
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-white"
                  style={{ backgroundColor: LINEAGE_STYLES[selectedPlace.lineage].hex }}
                >
                  {selectedPlace.number}
                </span>
                <span>{selectedPlace.dateSpan}</span>
              </span>
              <span className="font-mono text-[10px] text-sepia">
                {Math.abs(selectedPlace.lat).toFixed(2)}° {selectedPlace.lat >= 0 ? 'N' : 'S'},{' '}
                {Math.abs(selectedPlace.lng).toFixed(2)}° {selectedPlace.lng >= 0 ? 'E' : 'W'}
              </span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
              {selectedPlace.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-sepia">{selectedPlace.region}</p>
            <p className="mt-2.5 text-xs leading-relaxed text-ink/90">{selectedPlace.description}</p>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 archival-scroll">
            {/* People & Events Filter (inspired by frame4_places.jpg) */}
            <div>
              <div className="mb-2 font-serif text-base font-medium text-ink">
                People &amp; events
              </div>
              <div className="relative mb-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-sepia" />
                <input
                  type="text"
                  value={eventFilter}
                  onChange={(e) => setEventFilter(e.target.value)}
                  placeholder="Filter by name, year or event"
                  className="w-full rounded-xl border border-stone bg-parchment py-1.5 pl-8 pr-3 text-xs text-ink placeholder:text-sepia/70 focus:border-hasara focus:outline-none"
                />
              </div>

              <div className="divide-y divide-stone/70">
                {filteredPlaceEvents.map((ev, idx) => {
                  const st = LINEAGE_STYLES[ev.lineage];
                  return (
                    <div key={idx} className="flex items-start gap-3 py-2.5">
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${st.badgeBg} ${st.badgeText}`}
                      >
                        {ev.personName
                          .split(' ')
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </span>
                      <div className="min-w-0 flex-1">
                        {ev.personId ? (
                          <button
                            type="button"
                            onClick={() => onSelectPerson(ev.personId!)}
                            className="text-left text-xs font-semibold text-ink hover:text-hasara hover:underline"
                          >
                            {ev.personName}
                          </button>
                        ) : (
                          <div className="text-xs font-semibold text-ink">{ev.personName}</div>
                        )}
                        <div className="mt-0.5 text-xs text-sepia">
                          <span className="font-mono text-[11px] text-ink/80">{ev.year}</span> ·{' '}
                          {ev.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Verified Street Addresses */}
            {selectedPlace.addresses && selectedPlace.addresses.length > 0 && (
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-sepia">
                  Documented Addresses &amp; Landmarks
                </div>
                <ul className="space-y-1 rounded-xl border border-stone bg-parchment p-3 text-xs text-ink">
                  {selectedPlace.addresses.map((addr, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-hasara" />
                      <span>{addr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Linked Artifacts */}
            {linkedArtifacts.length > 0 && (
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-sepia">
                  Records from This Place ({linkedArtifacts.length})
                </div>
                <div className="space-y-2">
                  {linkedArtifacts.slice(0, 5).map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onOpenArtifact(art.id)}
                      className="flex w-full items-center gap-2.5 rounded-xl border border-stone bg-parchment p-2 text-left transition-colors hover:border-hasara"
                    >
                      <div className="flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded bg-parchment-deep">
                        {art.imagePath ? (
                          <img
                            src={art.imagePath}
                            alt={art.shortTitle}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FileText className="h-4 w-4 text-pow" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-ink">
                          {art.shortTitle}
                        </div>
                        <div className="font-mono text-[10px] text-sepia">{art.date}</div>
                      </div>
                      <ZoomIn className="h-3.5 w-3.5 shrink-0 text-hasara" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Linked People Pills */}
            {linkedPeople.length > 0 && (
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-sepia">
                  Connected Ancestors
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {linkedPeople.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectPerson(p.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-stone bg-parchment px-2.5 py-1 text-[11px] font-medium text-ink hover:border-hasara hover:text-hasara"
                    >
                      <User className="h-3 w-3 text-sepia" />
                      <span>{p.shortName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Sources */}
            {selectedPlace.sources.length > 0 && (
              <div className="border-t border-stone pt-3">
                {selectedPlace.sources.map((src) =>
                  src.url ? (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-hasara hover:underline"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* All 13 Verified Locations Clickable Directory Grid */}
      <section className="mt-10">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-sepia">
              Complete Gazetteer · Click Any Card to Fly Map
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink">
              All 13 Verified Ancestral &amp; Wartime Locations
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {PLACES.map((place) => {
            const isSelected = place.id === selectedPlaceId;
            const st = LINEAGE_STYLES[place.lineage];
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => handleSelectPlace(place.id, place.id === 'gary-in' ? 8 : 6)}
                className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-lukacs bg-[#F6ECE6]/75 shadow-archival'
                    : 'border-stone bg-parchment-card hover:-translate-y-0.5 hover:border-stone-dark hover:shadow-archival'
                }`}
              >
                <span
                  style={{
                    backgroundColor: isSelected ? '#B85D3B' : st.hex
                  }}
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white shadow-sm"
                >
                  {place.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-serif text-sm font-semibold text-ink">
                      {place.shortName}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-sepia">
                      {place.dateSpan}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-sepia">
                    {place.headline}
                  </p>
                  <div className="mt-2 font-mono text-[10px] text-sepia/80">
                    {Math.abs(place.lat).toFixed(4)}° {place.lat >= 0 ? 'N' : 'S'},{' '}
                    {Math.abs(place.lng).toFixed(4)}° {place.lng >= 0 ? 'E' : 'W'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
