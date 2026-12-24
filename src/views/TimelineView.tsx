import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  User,
  ZoomIn
} from 'lucide-react';
import { TIMELINE_ERAS, TIMELINE_EVENTS } from '../data/timeline';
import { ARTIFACTS_BY_ID } from '../data/artifacts';
import { PEOPLE_BY_ID } from '../data/people';

interface TimelineViewProps {
  onSelectPerson: (personId: string) => void;
  onOpenArtifact: (artifactId: string) => void;
  onOpenPlace: (placeId: string) => void;
}

type LineageFilter = 'all' | 'hasara' | 'souris' | 'wwii';

const LINEAGE_ACCENT: Record<
  'hasara' | 'souris' | 'wwii' | 'union',
  { dot: string; badge: string; label: string; border: string }
> = {
  hasara: {
    dot: 'bg-hasara',
    badge: 'bg-[#E7F0F2] text-[#2B5B6C]',
    label: 'Hasara & Lukacs',
    border: 'border-l-[#2B5B6C]'
  },
  souris: {
    dot: 'bg-souris',
    badge: 'bg-[#E6ECF5] text-[#26467A]',
    label: 'Souris & Spaliaras',
    border: 'border-l-[#26467A]'
  },
  wwii: {
    dot: 'bg-pow',
    badge: 'bg-[#F8E6E6] text-[#9E2A2B]',
    label: 'WWII & POW',
    border: 'border-l-[#9E2A2B]'
  },
  union: {
    dot: 'bg-lukacs',
    badge: 'bg-[#EFE9DD] text-[#524B42]',
    label: 'Both Families',
    border: 'border-l-[#B85D3B]'
  }
};

export const TimelineView: React.FC<TimelineViewProps> = ({
  onSelectPerson,
  onOpenArtifact,
  onOpenPlace
}) => {
  const [density, setDensity] = useState<'stories' | 'all'>('stories');
  const [lineageFilter, setLineageFilter] = useState<LineageFilter>('all');

  const filteredEvents = useMemo(() => {
    return TIMELINE_EVENTS.filter((ev) => {
      if (density === 'stories' && !ev.isStory) return false;
      if (lineageFilter === 'all') return true;
      if (lineageFilter === 'wwii') return ev.lineage === 'wwii';
      return ev.lineage === lineageFilter || ev.lineage === 'union';
    }).sort((a, b) => a.sortKey - b.sortKey);
  }, [density, lineageFilter]);

  const eventsByEra = useMemo(() => {
    return TIMELINE_ERAS.map((era) => ({
      era,
      events: filteredEvents.filter((ev) => ev.era === era.id)
    })).filter((g) => g.events.length > 0);
  }, [filteredEvents]);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-stone pb-5 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-hasara">
            Editorial Chronology · 1880 – 2010
          </div>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Family Timeline Across Five Eras
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-sepia">
            Trace 130 years from eastern Slovakia and the Greek Peloponnese through Ellis Island, Carnegie Steel, World War II skies, and Northwest Indiana.
          </p>
        </div>

        {/* Stories / All Density Toggle */}
        <div className="inline-flex self-start rounded-full border border-stone bg-parchment-card p-1 shadow-pill md:self-auto">
          <button
            type="button"
            onClick={() => setDensity('stories')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              density === 'stories' ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Stories</span>
          </button>
          <button
            type="button"
            onClick={() => setDensity('all')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              density === 'all' ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
            }`}
          >
            <span>All ({TIMELINE_EVENTS.length})</span>
          </button>
        </div>
      </div>

      {/* Lineage Filters */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All Lines' },
              { id: 'hasara', label: 'Hasara' },
              { id: 'souris', label: 'Souris' },
              { id: 'wwii', label: 'WWII & POW' }
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setLineageFilter(f.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                lineageFilter === f.id
                  ? 'border-ink bg-ink text-parchment'
                  : 'border-stone bg-parchment-card text-sepia hover:border-stone-dark hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <span className="font-mono text-[11px] text-sepia">
          Showing {filteredEvents.length} milestone{filteredEvents.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Era-Grouped Vertical Chronology */}
      <div className="space-y-12">
        {eventsByEra.map(({ era, events }) => (
          <section key={era.id}>
            {/* Era Divider Header */}
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone bg-parchment-card font-display text-lg font-semibold italic text-hasara shadow-sm">
                {era.roman}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h3 className="font-display text-2xl font-semibold text-ink">{era.title}</h3>
                  <span className="font-mono text-xs text-sepia">{era.years}</span>
                </div>
                <p className="text-xs text-sepia">{era.subtitle}</p>
              </div>
              <div className="hidden h-px flex-1 bg-stone sm:block" />
            </div>

            {/* Vertical Archival Spine */}
            <div className="relative ml-4 border-l border-stone-dark/70 pl-6 sm:ml-5 sm:pl-9">
              <div className="space-y-6">
                {events.map((ev) => {
                  const accent = LINEAGE_ACCENT[ev.lineage];
                  const inlineArtifacts = ev.artifactIds
                    .map((id) => ARTIFACTS_BY_ID[id])
                    .filter(Boolean);
                  const linkedPeople = ev.personIds
                    .map((id) => PEOPLE_BY_ID[id])
                    .filter(Boolean);

                  return (
                    <article
                      key={ev.id}
                      className={`relative rounded-2xl border border-stone border-l-4 ${accent.border} bg-parchment-card p-5 shadow-archival transition-shadow hover:shadow-archival-lg sm:p-6`}
                    >
                      {/* Spine Node Dot */}
                      <span
                        className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-parchment ${accent.dot} shadow-sm sm:-left-[43px]`}
                      />

                      {/* Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md border border-stone bg-parchment px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                            {ev.date}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${accent.badge}`}
                          >
                            {accent.label}
                          </span>
                        </div>

                        {ev.placeId ? (
                          <button
                            type="button"
                            onClick={() => onOpenPlace(ev.placeId!)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-sepia hover:text-hasara"
                          >
                            <MapPin className="h-3.5 w-3.5 text-hasara" />
                            <span>{ev.placeLabel}</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-sepia">
                            <MapPin className="h-3.5 w-3.5" />
                            <span>{ev.placeLabel}</span>
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <h4 className="mt-3 font-display text-2xl font-semibold leading-snug text-ink">
                        {ev.title}
                      </h4>
                      {ev.subtitle && (
                        <p className="mt-0.5 font-serif text-sm italic text-hasara">{ev.subtitle}</p>
                      )}
                      <p className="mt-2.5 font-serif text-[15px] leading-relaxed text-ink/90">
                        {ev.description}
                      </p>

                      {/* Inline Clickable Artifact Thumbnails */}
                      {inlineArtifacts.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-3">
                          {inlineArtifacts.map((art) => (
                            <button
                              key={art.id}
                              type="button"
                              onClick={() => onOpenArtifact(art.id)}
                              className="group flex items-center gap-2.5 overflow-hidden rounded-xl border border-stone bg-parchment p-1.5 pr-3 text-left transition-all hover:border-hasara hover:shadow-sm"
                            >
                              <div className="relative flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-parchment-deep">
                                {art.imagePath ? (
                                  <img
                                    src={art.imagePath}
                                    alt={art.shortTitle}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                  />
                                ) : (
                                  <FileText className="h-5 w-5 text-pow" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1 text-[10px] font-mono text-hasara">
                                  <ZoomIn className="h-3 w-3" />
                                  <span>Inspect Scan</span>
                                </div>
                                <div className="max-w-[190px] truncate text-xs font-semibold text-ink">
                                  {art.shortTitle}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Footer: Linked People + Primary Source Link */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone/70 pt-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {linkedPeople.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => onSelectPerson(p.id)}
                              className="inline-flex items-center gap-1 rounded-full border border-stone bg-parchment px-2.5 py-0.5 text-[11px] font-medium text-ink transition-colors hover:border-hasara hover:text-hasara"
                            >
                              <User className="h-3 w-3 text-sepia" />
                              <span>{p.shortName}</span>
                            </button>
                          ))}
                        </div>

                        {ev.sourceUrl && (
                          <a
                            href={ev.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-hasara hover:underline"
                          >
                            <span>{ev.sourceLabel ?? 'Primary Source'}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
