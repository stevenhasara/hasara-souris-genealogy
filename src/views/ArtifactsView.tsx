import React, { useMemo, useState } from 'react';
import {
  FileText,
  Grid,
  List,
  Search,
  Sparkles,
  ZoomIn
} from 'lucide-react';
import { ARTIFACTS } from '../data/artifacts';
import { ArtifactCategory } from '../types/genealogy';
import { LINEAGE_STYLES } from '../utils/lineage';

interface ArtifactsViewProps {
  onOpenArtifact: (artifactId: string) => void;
}

const CATEGORIES: Array<'All' | ArtifactCategory> = [
  'All',
  'Hasara Line',
  'Souris Line',
  'WWII & POW',
  'Yearbooks & Directories'
];

export const ArtifactsView: React.FC<ArtifactsViewProps> = ({ onOpenArtifact }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArtifactCategory>('All');
  const [layout, setLayout] = useState<'gallery' | 'index'>('gallery');
  const [filterText, setFilterText] = useState('');

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return ARTIFACTS.filter((art) => {
      if (selectedCategory !== 'All' && art.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.date.toLowerCase().includes(q) ||
        art.archiveSource.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.catalogCode.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, filterText]);

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = { All: ARTIFACTS.length };
    for (const a of ARTIFACTS) {
      map[a.category] = (map[a.category] ?? 0) + 1;
    }
    return map;
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
      {/* Header matching frame2_artifacts.jpg Gallery / Index editorial polish */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-stone pb-5 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-hasara">
            Primary Archival Vault · {ARTIFACTS.length} Original Documents &amp; Scans
          </div>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Artifacts &amp; Primary Source Scans
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-sepia">
            Click any document to open the full-screen <strong>click-to-zoom &amp; drag-to-pan lightbox</strong> (up to 400%) with highlighted AI-Archivist extraction callouts and verbatim transcriptions.
          </p>
        </div>

        {/* Gallery / Index Toggle (inspired by frame2_artifacts.jpg!) */}
        <div className="inline-flex self-start rounded-full border border-stone bg-parchment-card p-1 shadow-pill md:self-auto">
          <button
            type="button"
            onClick={() => setLayout('gallery')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              layout === 'gallery' ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => setLayout('index')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              layout === 'index' ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Index</span>
          </button>
        </div>
      </div>

      {/* Filter Pills + Quick Search */}
      <div className="mb-7 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'border-ink bg-ink text-parchment shadow-sm'
                    : 'border-stone bg-parchment-card text-sepia hover:border-stone-dark hover:text-ink'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    active ? 'bg-white/20 text-parchment' : 'bg-parchment-deep text-sepia'
                  }`}
                >
                  {countsByCategory[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-sepia" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter documents (e.g. Tulčík, 1950, MACR)..."
            className="w-full rounded-full border border-stone bg-parchment-card py-1.5 pl-9 pr-4 text-xs text-ink placeholder:text-sepia/70 focus:border-hasara focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-stone bg-parchment-card p-12 text-center text-sm text-sepia">
          No artifacts matched your current filter.
        </div>
      )}

      {layout === 'gallery' ? (
        /* Museum-Grade Generous Gallery Grid */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art) => {
            const st = LINEAGE_STYLES[art.lineage];
            return (
              <article
                key={art.id}
                onClick={() => onOpenArtifact(art.id)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone bg-parchment-card shadow-archival transition-all duration-200 hover:-translate-y-1 hover:border-stone-dark hover:shadow-archival-lg"
              >
                {/* Generous Document Preview Frame */}
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-stone/80 bg-[#EDE6D8] p-3">
                  {art.imagePath ? (
                    <img
                      src={art.imagePath}
                      alt={art.shortTitle}
                      loading="lazy"
                      className="max-h-full max-w-full rounded-[3px] object-contain shadow-[0_6px_18px_rgba(31,28,24,0.18)] transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    /* Archived Correspondence Card Preview */
                    <div className="flex h-full w-full flex-col justify-between rounded-lg border border-stone bg-parchment-card p-4 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-pow">
                          379th BGA Archive
                        </span>
                        <FileText className="h-4 w-4 text-pow" />
                      </div>
                      <div>
                        <div className="font-display text-lg font-semibold leading-tight text-ink">
                          Search No. 1203 — Lt. Steve P. Souris
                        </div>
                        <p className="mt-1.5 line-clamp-3 font-serif text-xs italic text-sepia">
                          &ldquo;Lt Steve P Souris, Bombardier, was in the 379th Bombardment Group and flew 8 missions with the 525th Bomb Squadron from 9/09/43 to 10/09/43...&rdquo;
                        </p>
                      </div>
                      <div className="font-mono text-[10px] text-sepia">
                        June 17–18, 2004 · Full 10-Man Crew &amp; Missions 29–36
                      </div>
                    </div>
                  )}

                  {/* Top-left catalog pill */}
                  <span className="absolute left-3 top-3 rounded-md border border-stone/80 bg-parchment-card/95 px-2 py-0.5 font-mono text-[10px] font-medium text-ink shadow-sm backdrop-blur-sm">
                    {art.date}
                  </span>

                  {/* Hover Zoom Prompt */}
                  <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-parchment opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                    <ZoomIn className="h-3 w-3" />
                    <span>Inspect &amp; Zoom</span>
                  </div>
                </div>

                {/* Metadata Body */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${st.badgeBg} ${st.badgeText}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dotBg}`} />
                        {art.badgeText}
                      </span>
                      <span className="font-mono text-[10px] text-sepia">{art.catalogCode}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold leading-snug text-ink group-hover:text-hasara">
                      {art.shortTitle}
                    </h3>

                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-sepia">
                      {art.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-stone/70 pt-3 text-[11px] text-sepia">
                    <span className="truncate pr-2">{art.archiveSource.split('·')[0].trim()}</span>
                    {art.boundingBoxes.length > 0 && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-medium text-hasara">
                        <Sparkles className="h-3 w-3" />
                        {art.boundingBoxes.length} callouts
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Crisp Archival Index Table */
        <div className="overflow-x-auto rounded-2xl border border-stone bg-parchment-card shadow-archival">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-stone bg-parchment font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                <th className="px-4 py-3">Preview</th>
                <th className="px-4 py-3">Code / Date</th>
                <th className="px-4 py-3">Archival Document</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Repository</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone/70">
              {filtered.map((art) => {
                const st = LINEAGE_STYLES[art.lineage];
                return (
                  <tr
                    key={art.id}
                    onClick={() => onOpenArtifact(art.id)}
                    className="cursor-pointer transition-colors hover:bg-parchment-deep/60"
                  >
                    <td className="px-4 py-3">
                      <div className="flex h-12 w-16 items-center justify-center overflow-hidden rounded border border-stone bg-parchment-deep">
                        {art.imagePath ? (
                          <img
                            src={art.imagePath}
                            alt={art.shortTitle}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FileText className="h-5 w-5 text-pow" />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="font-mono text-[11px] font-semibold text-ink">
                        {art.catalogCode}
                      </div>
                      <div className="font-mono text-[10px] text-sepia">{art.date}</div>
                    </td>
                    <td className="max-w-md px-4 py-3">
                      <div className="font-serif text-sm font-medium text-ink">{art.title}</div>
                      <div className="mt-0.5 line-clamp-1 text-[11px] text-sepia">{art.badgeText}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${st.badgeBg} ${st.badgeText}`}
                      >
                        {art.category}
                      </span>
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-3 text-sepia">
                      {art.archiveSource}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full border border-stone bg-parchment px-3 py-1 font-medium text-ink hover:border-hasara">
                        <ZoomIn className="h-3 w-3" />
                        Zoom
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
