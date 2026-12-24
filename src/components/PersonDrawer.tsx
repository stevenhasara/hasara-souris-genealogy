import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  ExternalLink,
  FileText,
  MapPin,
  Shield,
  Users,
  X
} from 'lucide-react';
import { PEOPLE_BY_ID } from '../data/people';
import { ARTIFACTS_BY_ID } from '../data/artifacts';
import { PLACES_BY_ID } from '../data/places';
import { getConfidenceBadge, LINEAGE_STYLES } from '../utils/lineage';

interface PersonDrawerProps {
  personId: string | null;
  onClose: () => void;
  onSelectPerson: (personId: string) => void;
  onOpenArtifact: (artifactId: string) => void;
  onOpenPlace: (placeId: string) => void;
}

type DrawerTab = 'story' | 'family' | 'sources' | 'notes';

export const PersonDrawer: React.FC<PersonDrawerProps> = ({
  personId,
  onClose,
  onSelectPerson,
  onOpenArtifact,
  onOpenPlace
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('story');

  useEffect(() => {
    setActiveTab('story');
  }, [personId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && personId) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [personId, onClose]);

  if (!personId) return null;
  const person = PEOPLE_BY_ID[personId];
  if (!person) return null;

  const lineageStyle = LINEAGE_STYLES[person.lineage];
  const confBadge = getConfidenceBadge(person.confidence);

  const parents = (person.parentIds ?? []).map((id) => PEOPLE_BY_ID[id]).filter(Boolean);
  const spouses = (person.spouseIds ?? []).map((id) => PEOPLE_BY_ID[id]).filter(Boolean);
  const siblings = (person.siblingIds ?? []).map((id) => PEOPLE_BY_ID[id]).filter(Boolean);
  const children = (person.childrenIds ?? []).map((id) => PEOPLE_BY_ID[id]).filter(Boolean);
  const linkedArtifacts = person.artifactIds.map((id) => ARTIFACTS_BY_ID[id]).filter(Boolean);
  const linkedPlaces = person.placeIds.map((id) => PLACES_BY_ID[id]).filter(Boolean);

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-[2px]" onClick={onClose}>
      <aside
        className="relative flex h-full w-full max-w-xl flex-col border-l border-stone bg-parchment-card shadow-archival-lg"
        onClick={(e) => e.stopPropagation()}
        aria-label={`Archival dossier for ${person.name}`}
      >
        {/* Top Lineage Accent Bar */}
        <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: lineageStyle.hex }} />

        {/* Header */}
        <div className="shrink-0 border-b border-stone/80 px-6 pb-4 pt-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${lineageStyle.badgeBg} ${lineageStyle.badgeText}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${lineageStyle.dotBg}`} />
                  {lineageStyle.label}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${confBadge.className}`}>
                  {confBadge.label}
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                {person.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-sepia">
                {person.relationToRoot} · <span className="font-mono">{person.displayYears}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-stone bg-parchment p-2 text-sepia transition-colors hover:bg-parchment-deep hover:text-ink"
              aria-label="Close person drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {person.militaryBadge && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-pow/30 bg-[#F8E6E6] px-2.5 py-1 text-xs font-semibold text-pow">
              <Award className="h-3.5 w-3.5" />
              <span>{person.militaryBadge}</span>
            </div>
          )}

          {person.confidence === 'lead' && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300/80 bg-amber-50/90 p-2.5 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                <strong>Unverified Lead:</strong> Flagged explicitly for verification on raw Tulčík Catholic parish microfilm. Not yet proven as a primary record.
              </span>
            </div>
          )}

          {/* 4 Tabs */}
          <div className="mt-4 flex gap-1 rounded-xl border border-stone/80 bg-parchment-deep p-1">
            {(
              [
                { id: 'story', label: 'Story', icon: BookOpen },
                { id: 'family', label: 'Family', icon: Users },
                { id: 'sources', label: `Sources (${person.sources.length})`, icon: ExternalLink },
                { id: 'notes', label: 'Notes', icon: FileText }
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-all ${
                  activeTab === id
                    ? 'bg-parchment-card text-ink shadow-sm'
                    : 'text-sepia hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Tab Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 archival-scroll">
          {activeTab === 'story' && (
            <div className="space-y-5">
              {/* Vital Facts Grid */}
              <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-stone/80 bg-parchment/80 p-4 text-xs sm:grid-cols-2">
                {person.birthDate && (
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">Born</div>
                    <div className="mt-0.5 font-medium text-ink">{person.birthDate}</div>
                    {person.birthPlace && <div className="text-sepia">{person.birthPlace}</div>}
                  </div>
                )}
                {person.deathDate && (
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">Passed</div>
                    <div className="mt-0.5 font-medium text-ink">{person.deathDate}</div>
                    {person.deathPlace && <div className="text-sepia">{person.deathPlace}</div>}
                  </div>
                )}
                {person.occupation && (
                  <div className="sm:col-span-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">Occupation &amp; Service</div>
                    <div className="mt-0.5 font-medium text-ink">{person.occupation}</div>
                  </div>
                )}
                {person.burialPlace && (
                  <div className="sm:col-span-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">Burial</div>
                    <div className="mt-0.5 text-ink">{person.burialPlace}</div>
                  </div>
                )}
              </div>

              {/* Military Dossier Box (Steve P. Souris) */}
              {person.militarySummary && (
                <div className="rounded-xl border border-pow/30 bg-[#FDF5F5] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-pow">
                    <Shield className="h-4 w-4" />
                    <span>WWII Military &amp; POW Record</span>
                  </div>
                  <dl className="space-y-1.5 text-xs">
                    <div>
                      <dt className="inline font-semibold text-ink">Rank / Serial: </dt>
                      <dd className="inline font-mono text-sepia">
                        {person.militarySummary.rank} · ASN {person.militarySummary.asn}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Unit: </dt>
                      <dd className="inline text-sepia">{person.militarySummary.unit}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Aircraft &amp; Base: </dt>
                      <dd className="inline text-sepia">
                        {person.militarySummary.aircraft} · {person.militarySummary.base}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">MACR: </dt>
                      <dd className="inline font-mono text-sepia">{person.militarySummary.macr}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">POW Route: </dt>
                      <dd className="inline text-sepia">{person.militarySummary.powCamps}</dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Narrative Paragraphs */}
              <div className="space-y-3 font-serif text-[15px] leading-relaxed text-ink/90">
                {person.story.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Places */}
              {linkedPlaces.length > 0 && (
                <div>
                  <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                    Documented Places
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {linkedPlaces.map((pl) => (
                      <button
                        key={pl.id}
                        type="button"
                        onClick={() => {
                          onOpenPlace(pl.id);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-parchment px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-hasara hover:bg-parchment-deep"
                      >
                        <MapPin className="h-3 w-3 text-hasara" />
                        <span>{pl.shortName}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Clickable Artifact Thumbnails */}
              {linkedArtifacts.length > 0 && (
                <div>
                  <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                    Linked Primary Artifacts ({linkedArtifacts.length}) — Click to Zoom
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {linkedArtifacts.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => onOpenArtifact(art.id)}
                        className="group overflow-hidden rounded-xl border border-stone bg-parchment text-left transition-all hover:border-hasara/60 hover:shadow-archival"
                      >
                        <div className="flex h-28 items-center justify-center overflow-hidden bg-parchment-deep">
                          {art.imagePath ? (
                            <img
                              src={art.imagePath}
                              alt={art.shortTitle}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex flex-col items-center gap-1 px-3 text-center text-sepia">
                              <FileText className="h-6 w-6 text-pow" />
                              <span className="font-mono text-[10px] uppercase">Archived Letter</span>
                            </div>
                          )}
                        </div>
                        <div className="p-2.5">
                          <div className="font-mono text-[10px] text-sepia">{art.date}</div>
                          <div className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-ink group-hover:text-hasara">
                            {art.shortTitle}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'family' && (
            <div className="space-y-5">
              {person.marriageInfo && (
                <div className="rounded-xl border border-stone bg-parchment px-4 py-3 text-xs text-ink">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-sepia">Marriage · </span>
                  {person.marriageInfo}
                </div>
              )}

              {[
                { title: 'Parents', list: parents },
                { title: 'Spouse', list: spouses },
                { title: 'Siblings', list: siblings },
                { title: 'Children', list: children }
              ].map(({ title, list }) =>
                list.length > 0 ? (
                  <div key={title}>
                    <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                      {title} ({list.length})
                    </h3>
                    <div className="space-y-1.5">
                      {list.map((rel) => {
                        const st = LINEAGE_STYLES[rel.lineage];
                        return (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => onSelectPerson(rel.id)}
                            className="flex w-full items-center justify-between gap-3 rounded-xl border border-stone/80 bg-parchment px-3.5 py-2.5 text-left transition-all hover:border-stone-dark hover:bg-parchment-deep"
                          >
                            <div className="min-w-0">
                              <div className="truncate font-serif text-sm font-medium text-ink">
                                {rel.name}
                              </div>
                              <div className="truncate text-xs text-sepia">
                                {rel.displayYears} · {rel.relationToRoot}
                              </div>
                            </div>
                            <span
                              className={`h-2.5 w-2.5 shrink-0 rounded-full ${st.dotBg}`}
                              title={st.label}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null
              )}

              {(person.id === 'lawrence-hasara' || person.id === 'celeste-souris') && (
                <div className="rounded-xl border border-stone/80 bg-parchment-deep/60 p-3.5 text-xs text-sepia">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink">
                    Next Generation (Children of Larry &amp; Celeste)
                  </div>
                  <p className="mt-1">
                    Kristen Hasara, Trisha Hasara, and Steven Lawrence Hasara — preserved here as family context while the tree remains centered on Root Couple <strong>Lawrence &ldquo;Larry&rdquo; Hasara &amp; Celeste Souris</strong>.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'sources' && (
            <div className="space-y-3">
              {person.sources.length === 0 ? (
                <p className="rounded-xl border border-stone bg-parchment p-4 text-xs text-sepia">
                  Cross-referenced via linked household censuses and family obituaries listed on parents&rsquo; profiles.
                </p>
              ) : (
                person.sources.map((src) => (
                  <div
                    key={src.id}
                    className="rounded-xl border border-stone/90 bg-parchment p-3.5 transition-colors hover:border-stone-dark"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        {src.repository && (
                          <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">
                            {src.repository}
                          </div>
                        )}
                        <div className="mt-0.5 text-sm font-medium text-ink">{src.label}</div>
                      </div>
                      {src.url && (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone bg-parchment-card px-3 py-1 text-xs font-medium text-hasara transition-colors hover:border-hasara hover:bg-hasara hover:text-parchment"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              {person.alsoKnownAs && person.alsoKnownAs.length > 0 && (
                <div className="rounded-xl border border-stone bg-parchment p-3.5 text-xs">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">
                    Recorded Name Variants
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {person.alsoKnownAs.map((aka) => (
                      <span
                        key={aka}
                        className="rounded-md border border-stone bg-parchment-card px-2 py-0.5 font-mono text-[11px] text-ink"
                      >
                        {aka}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {person.residences && person.residences.length > 0 && (
                <div className="rounded-xl border border-stone bg-parchment p-3.5 text-xs">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">
                    Verified Addresses &amp; Residences
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-ink">
                    {person.residences.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-sepia">
                  Archivist Notes &amp; Discrepancy Checks
                </div>
                {person.notes.map((note, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-stone/90 bg-parchment p-3.5 text-xs leading-relaxed text-ink"
                  >
                    {note}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
