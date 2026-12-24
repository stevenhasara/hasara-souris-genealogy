import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, FileText, MapPin, Search, User, X } from 'lucide-react';
import { PEOPLE } from '../data/people';
import { ARTIFACTS } from '../data/artifacts';
import { PLACES } from '../data/places';
import { TIMELINE_EVENTS } from '../data/timeline';
import { LINEAGE_STYLES } from '../utils/lineage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPerson: (personId: string) => void;
  onSelectArtifact: (artifactId: string) => void;
  onSelectPlace: (placeId: string) => void;
  onJumpTimeline: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectPerson,
  onSelectArtifact,
  onSelectPlace,
  onJumpTimeline
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchText = (text: string) => !q || text.toLowerCase().includes(q);

    const people = PEOPLE.filter((p) =>
      matchText(
        `${p.name} ${p.alsoKnownAs?.join(' ') ?? ''} ${p.occupation ?? ''} ${p.birthPlace ?? ''} ${p.summary}`
      )
    ).slice(0, q ? 8 : 4);

    const artifacts = ARTIFACTS.filter((a) =>
      matchText(`${a.title} ${a.date} ${a.category} ${a.summary} ${a.transcription.join(' ')}`)
    ).slice(0, q ? 8 : 4);

    const places = PLACES.filter((pl) =>
      matchText(`${pl.name} ${pl.region} ${pl.headline} ${pl.description}`)
    ).slice(0, q ? 6 : 3);

    const events = q
      ? TIMELINE_EVENTS.filter((ev) =>
          matchText(`${ev.title} ${ev.date} ${ev.description} ${ev.placeLabel}`)
        ).slice(0, 5)
      : [];

    return { people, artifacts, places, events };
  }, [query]);

  if (!isOpen) return null;

  const totalCount =
    results.people.length +
    results.artifacts.length +
    results.places.length +
    results.events.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-stone bg-parchment-card shadow-archival-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-sepia" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people, Tulčík, B-17G, Stalag Luft III, candy store, crane operator..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-sepia/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-sepia hover:bg-parchment-deep hover:text-ink"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto p-3 archival-scroll">
          {totalCount === 0 && (
            <p className="py-10 text-center text-sm text-sepia">
              No archival records matched &ldquo;{query}&rdquo;.
            </p>
          )}

          {results.people.length > 0 && (
            <div className="mb-4">
              <div className="mb-1.5 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                People ({results.people.length})
              </div>
              <div className="space-y-1">
                {results.people.map((person) => {
                  const st = LINEAGE_STYLES[person.lineage];
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => {
                        onSelectPerson(person.id);
                        onClose();
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-parchment-deep"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${st.badgeBg} ${st.badgeText}`}
                        >
                          <User className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-serif text-sm font-medium text-ink">
                            {person.name}
                          </div>
                          <div className="truncate text-xs text-sepia">
                            {person.relationToRoot} · {person.displayYears}
                          </div>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${st.badgeBg} ${st.badgeText}`}>
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.artifacts.length > 0 && (
            <div className="mb-4">
              <div className="mb-1.5 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                Archival Artifacts ({results.artifacts.length})
              </div>
              <div className="space-y-1">
                {results.artifacts.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onSelectArtifact(art.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-parchment-deep"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-stone bg-parchment text-sepia">
                        <FileText className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-ink">{art.shortTitle}</div>
                        <div className="truncate text-xs text-sepia">
                          {art.date} · {art.archiveSource}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-sepia">{art.catalogCode}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.places.length > 0 && (
            <div className="mb-4">
              <div className="mb-1.5 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                Verified Places ({results.places.length})
              </div>
              <div className="space-y-1">
                {results.places.map((place) => (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => {
                      onSelectPlace(place.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-parchment-deep"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-mono font-semibold text-parchment">
                        {place.number}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-ink">{place.name}</div>
                        <div className="truncate text-xs text-sepia">{place.headline}</div>
                      </div>
                    </div>
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-sepia" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.events.length > 0 && (
            <div>
              <div className="mb-1.5 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                Timeline Milestones ({results.events.length})
              </div>
              <div className="space-y-1">
                {results.events.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      onJumpTimeline();
                      onClose();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-parchment-deep"
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0 text-sepia" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink">{ev.title}</div>
                      <div className="truncate text-xs text-sepia">
                        {ev.date} · {ev.placeLabel}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
