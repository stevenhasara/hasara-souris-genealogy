import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Printer,
  Shield,
  ZoomIn
} from 'lucide-react';
import {
  B17_CREW,
  BOXING_BOUTS,
  COMBAT_MISSIONS,
  OPEN_RESEARCH_LEADS
} from '../data/militaryAndBoxing';
import { ARTIFACTS_BY_ID } from '../data/artifacts';
import { LINEAGE_STYLES } from '../utils/lineage';

interface SummaryViewProps {
  onOpenArtifact: (artifactId: string) => void;
  onSelectPerson: (personId: string) => void;
}

const CHAPTERS = [
  { id: 'prologue', roman: 'P', title: 'Prologue: Two Rivers to Lake Michigan' },
  { id: 'ch-1', roman: 'I', title: 'From Tulčík to the Homestead Furnaces' },
  { id: 'ch-2', roman: 'II', title: 'Overhead Cranes, Lukacs & Seven Children' },
  { id: 'ch-3', roman: 'III', title: 'From the Aegean & Texas to West 5th Ave.' },
  { id: 'ch-4', roman: 'IV', title: 'Ring Wars: The Welterweight from Gary' },
  { id: 'ch-5', roman: 'V', title: 'Triangle K, Black Week & Stalag Luft III' },
  { id: 'ch-6', roman: 'VI', title: 'Gulf Station, Bradenton & Open Leads' }
];

interface InlineSnippetProps {
  artifactId: string;
  caption: string;
  onOpen: (id: string) => void;
}

/**
 * Editorial centered archival document snippet matching reference frame5_summary.jpg!
 */
const InlineSnippet: React.FC<InlineSnippetProps> = ({ artifactId, caption, onOpen }) => {
  const art = ARTIFACTS_BY_ID[artifactId];
  if (!art || !art.imagePath) return null;

  return (
    <figure className="print-break-avoid my-8 flex flex-col items-center">
      <button
        type="button"
        onClick={() => onOpen(artifactId)}
        className="group relative overflow-hidden rounded-lg border border-stone bg-[#EFE9DC] p-2 shadow-archival transition-all hover:border-hasara hover:shadow-archival-lg"
      >
        <img
          src={art.imagePath}
          alt={caption}
          loading="lazy"
          className="max-h-64 w-auto max-w-full rounded-[2px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-parchment opacity-90 shadow group-hover:opacity-100">
          <ZoomIn className="h-3 w-3" />
          Zoom Scan
        </span>
      </button>
      <figcaption className="mt-2.5 max-w-lg text-center font-serif text-sm italic text-hasara">
        {caption}
      </figcaption>
    </figure>
  );
};

export const SummaryView: React.FC<SummaryViewProps> = ({
  onOpenArtifact,
  onSelectPerson
}) => {
  const [boxingOpen, setBoxingOpen] = useState(true);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10">
      {/* Top Action & Mobile TOC Bar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-stone pb-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sepia">
          <BookOpen className="h-4 w-4 text-hasara" />
          <span>Heirloom Family Monograph · Revised Dec 24, 2026</span>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-full border border-stone bg-parchment-card px-4 py-1.5 text-xs font-medium text-ink shadow-pill transition-colors hover:border-ink hover:bg-ink hover:text-parchment"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Export PDF</span>
        </button>
      </div>

      {/* Mobile Sticky-Friendly Chapter Jump Strip */}
      <div className="no-print mb-6 flex gap-1.5 overflow-x-auto pb-1 lg:hidden archival-scroll">
        {CHAPTERS.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className="shrink-0 rounded-full border border-stone bg-parchment-card px-3 py-1 text-xs font-medium text-sepia hover:border-hasara hover:text-hasara"
          >
            <span className="mr-1 font-display italic text-hasara">{ch.roman}.</span>
            {ch.title.split(':')[0]}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sticky Left Chapter Navigation Sidebar (Desktop) */}
        <aside className="no-print hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-stone bg-parchment-card p-5 shadow-archival">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-sepia">
              Contents
            </div>
            <nav aria-label="Monograph chapters" className="mt-3 space-y-1.5">
              {CHAPTERS.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className="group flex items-baseline gap-2.5 rounded-lg px-2 py-1.5 text-xs transition-colors hover:bg-parchment-deep"
                >
                  <span className="w-5 shrink-0 font-display text-sm font-semibold italic text-hasara">
                    {ch.roman}
                  </span>
                  <span className="leading-snug text-sepia group-hover:text-ink">{ch.title}</span>
                </a>
              ))}
            </nav>

            <div className="mt-5 border-t border-stone pt-4 text-[11px] leading-relaxed text-sepia">
              Centered on root couple{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('lawrence-hasara')}
                className="font-semibold text-hasara hover:underline"
              >
                Lawrence &ldquo;Larry&rdquo; Hasara
              </button>{' '}
              &amp;{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('celeste-souris')}
                className="font-semibold text-souris hover:underline"
              >
                Celeste Souris
              </button>
              . Click any document excerpt to zoom.
            </div>
          </div>
        </aside>

        {/* Main Book-Style Narrative Manuscript */}
        <article className="print-full-width rounded-3xl border border-stone bg-parchment-card px-6 py-10 shadow-archival sm:px-12 sm:py-14 lg:col-span-9">
          {/* Book Title Page Header */}
          <header className="mb-12 border-b border-stone pb-10 text-center">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-hasara">
              A Documentary Family Chronicle · 1880 – 2010
            </div>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Steel, Candy &amp; Silver Wings
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-sepia">
              The Intertwined Histories of the Hasara, Lukacs, Souris &amp; Spaliaras Families—Centered on Lawrence &ldquo;Larry&rdquo; Hasara &amp; Celeste Souris
            </p>
            <div className="mt-6 flex items-center justify-center gap-3 font-mono text-[11px] text-sepia">
              <span>Tulčík, Slovakia</span>
              <span>·</span>
              <span>Lousika &amp; Cythira, Greece</span>
              <span>·</span>
              <span>Gary, Indiana</span>
            </div>
          </header>

          {/* PROLOGUE */}
          <section id="prologue" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Prologue: Two Rivers to Lake Michigan
            </h3>
            <p className="drop-cap">
              Two immigrant journeys born more than a thousand miles apart—one in the Slovak hills of Šariš County in old Austria-Hungary, the other along the Peloponnese and Ionian islands of Greece—found their shared American harbor in the booming steel city of Gary, Indiana. At the center of this archive stand{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('lawrence-hasara')}
                className="font-semibold text-hasara underline decoration-hasara/40 underline-offset-4 hover:decoration-hasara"
              >
                Lawrence &ldquo;Larry&rdquo; Hasara
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('celeste-souris')}
                className="font-semibold text-souris underline decoration-souris/40 underline-offset-4 hover:decoration-souris"
              >
                Celeste Souris
              </button>
              , whose marriage joined the seven-child Slovak–Hungarian household of steel-mill crane operator Steve George Hasara &amp; Mary Lukacs with the Greek–American family of WWII B-17G bombardier and former pro boxer Steve Peter Souris &amp; Goldie Spaliaras.
            </p>
            <p>
              What makes their convergence almost cinematic is how tightly the two families&rsquo; paths brushed even decades earlier: on September 12, 1918, both great-grandfathers signed WWI draft cards on the very same morning; before Pearl Harbor, John Hasara, Steve Hasara, and Steve Souris all drew paychecks from the same steel giant, <strong>Carnegie-Illinois Steel</strong>; and in their nineties, both grandfathers spent their sunlit final chapters in Bradenton, Florida.
            </p>
          </section>

          <hr className="my-12 border-stone" />

          {/* CHAPTER I */}
          <section id="ch-1" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-hasara">
              Chapter I · Paternal Origins
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink">
              From Tulčík to the Homestead Furnaces
            </h3>
            <p className="drop-cap">
              For years, the exact European village of patriarch{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('john-hasara')}
                className="font-semibold text-hasara underline decoration-hasara/40 underline-offset-4"
              >
                John George Hasara (János Haszara)
              </button>{' '}
              was an open question pointing generally toward eastern Slovakia. In December 2026, federal court ledger page 489 from Pittsburgh—Allegheny County Declaration of Intention <strong>#22889</strong>, sworn November 2, 1913—settled the mystery permanently. In crisp court ink, signed in his own hand as <em>Janos Haszara</em>, he declared himself born on <strong>July 25, 1880</strong> in <strong>&ldquo;Tultszik, Hungary&rdquo;</strong>—today <strong>Tulčík</strong> in the Prešov District of eastern Slovakia.
            </p>
            <p>
              The same document charts his ocean crossing with precision: departing <strong>Antwerp, Belgium</strong> aboard the Red Star Line steamship <strong>SS Vaderland</strong>, János reached the Port of New York on or about <strong>January 14, 1903</strong>. Standing 5&rsquo;6&rdquo; and weighing 140 pounds, he traveled west to Pennsylvania&rsquo;s Monongahela steel valley, settled in Munhall (849 Whitaker Rd. and later 144 Smiths Lane), married{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('anna-pohar')}
                className="font-semibold text-hasara underline decoration-hasara/40 underline-offset-4"
              >
                Anna Pohar
              </button>{' '}
              (1888–1947), and took up heavy mill work at <strong>Carnegie Steel Co.&rsquo;s Homestead Works</strong>.<sup className="ml-0.5 font-mono text-[10px] text-hasara">1</sup>
            </p>

            <InlineSnippet
              artifactId="art-john-decl-1913-scan"
              caption="Declaration of Intention #22889 (Nov 2, 1913, Pittsburgh): proving Tulčík, Slovakia, Antwerp, SS Vaderland, and Jan 14, 1903 New York arrival."
              onOpen={onOpenArtifact}
            />

            <p>
              Around 1920, John and Anna brought their large family—eight children according to a grandchild&rsquo;s account, including US-born son Steve (b. Nov 28, 1906, Homestead)—west to Gary, Indiana. Even at age 62 in April 1942, John&rsquo;s WWII draft card shows him living at <strong>1130 W. 13th Ave.</strong> and still working for <strong>Gary Works / Carnegie-Illinois Steel</strong>, with Andy Hasara just down the block at 1208 W. 13th Ave.
            </p>
          </section>

          <hr className="my-12 border-stone" />

          {/* CHAPTER II */}
          <section id="ch-2" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-lukacs">
              Chapter II · The Gary Steelworker Household
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink">
              Overhead Cranes, the Lukacs Family &amp; Seven Children
            </h3>
            <p className="drop-cap">
              On October 23, 1929,{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('steve-george-hasara')}
                className="font-semibold text-hasara underline decoration-hasara/40 underline-offset-4"
              >
                Steve George Hasara
              </button>{' '}
              and Ohio-born{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('mary-lukacs')}
                className="font-semibold text-lukacs underline decoration-lukacs/40 underline-offset-4"
              >
                Mary Marcella Lukacs
              </button>{' '}
              (1911–1984) obtained Lake County Marriage License <strong>#A-5255</strong> in Crown Point (ceremony solemnized June 3, 1930 by Joseph Nemeth). By February 1931, the Gary telephone book listed <em>&ldquo;Hasara Steve r 224 Polk … 6039,&rdquo;</em> just three months before their eldest child Marianne arrived.
            </p>
            <p>
              Two federal census pages unlocked extraordinary family proof. On April 6, 1940 at <strong>1734 Van Buren Street</strong>, Steve and Mary lived immediately beside Mary&rsquo;s previously unrecorded Hungarian-born parents—<strong>John M. Lukacs</strong> (52, steel-mill laborer) and <strong>Martha Lukacs</strong> (50)—along with five-year-old sister <strong>Theresa</strong>. Ten years later, on April 17, 1950 at <strong>321 Monroe Street</strong>, the census enumerator wrote the words that verified decades of family memory: Steve G. Hasara Sr. (43), <strong>&ldquo;Overhead crane operator — Steel Mill,&rdquo;</strong> with father-in-law John M. Lukacs (63, sheet-mill shearer) and 14-year-old Theresa living right inside the Hasara home.
            </p>

            <InlineSnippet
              artifactId="art-steve-1950-census"
              caption="1950 Gary Census (321 Monroe St., Sheet 19): confirming Steve G. Hasara Sr. as 'Overhead crane operator, Steel Mill' alongside father-in-law John M. Lukacs."
              onOpen={onOpenArtifact}
            />

            <p>
              Steve and Mary raised <strong>seven children</strong>—<strong>Marianne</strong> (1931–2004), <strong>Stephen Harold</strong> (1936–2010), <strong>Ronald Robert</strong> (1938–1983), <strong>Gerald Wayne</strong> (1944–2007), <strong>Anthony &ldquo;Tony,&rdquo;</strong> <strong>Lawrence &ldquo;Larry&rdquo;</strong>, and <strong>Thomas &ldquo;Tom.&rdquo;</strong> Anchored in <strong>Holy Trinity (Slovak) Parish</strong>—where <em>&ldquo;Mr. and Mrs. Stephen Hasara Sr.&rdquo;</em> appear on page 226 of the 1961 Golden Jubilee Patron roster—their sons filled the pages of Bishop Noll Institute yearbooks from 1954 through 1965.
            </p>

            <InlineSnippet
              artifactId="art-parish-1961-crop"
              caption="The Story of Holy Trinity Parish: 50 Golden Years (1961, p. 226) — Parish Patrons."
              onOpen={onOpenArtifact}
            />
          </section>

          <hr className="my-12 border-stone" />

          {/* CHAPTER III */}
          <section id="ch-3" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-souris">
              Chapter III · Maternal Greek Heritage
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink">
              From the Aegean &amp; Texas to West 5th Avenue
            </h3>
            <p className="drop-cap drop-cap-souris">
              Across Gary in the Greek Orthodox parish of <strong>Sts. Constantine &amp; Helen</strong>,{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('peter-e-souris')}
                className="font-semibold text-souris underline decoration-souris/40 underline-offset-4"
              >
                Peter Emanuel Souris
              </button>{' '}
              (1881–1956) and his wife{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('persephone-souris')}
                className="font-semibold text-souris underline decoration-souris/40 underline-offset-4"
              >
                Persephone
              </button>{' '}
              (c. 1890–1969) built a lively entrepreneurial story. The 1930 Census reveals a surprising pre-Gary chapter: between roughly 1915 and 1917, Peter and Persephone lived in <strong>Texas</strong>, where daughters <strong>Mary</strong> and <strong>Sophie</strong> were born, before heading north to Indiana right ahead of son <strong>Steve Peter Souris&rsquo;s</strong> birth on <strong>February 16, 1918</strong>.
            </p>
            <p>
              Peter&rsquo;s September 12, 1918 WWI draft card reveals both his full middle name (<em>Pete Emanuel Souris</em>) and his early self-employed <strong>Coffee House</strong> at 33 W. 7th Ave. (co-owned as <em>Souris &amp; Marsillos</em>). His 1942 WWII draft card adds an electrifying clue in Box 6—handwriting his Greek birthplace as <strong>&ldquo;Cythira, Greece&rdquo;</strong> (the Ionian island of Kythira, awaiting final cross-check against his 1944 Hammond naturalization file). And the 1950 Gary Census at <strong>1210 W. 5th Avenue</strong> permanently vindicated beloved family lore: Peter E. Souris (68) was <strong>&ldquo;Personal Proprietor&rdquo; of a wholesale candy store</strong>, with returned war-hero son Steve listed as <strong>&ldquo;candy maker.&rdquo;</strong>
            </p>

            <InlineSnippet
              artifactId="art-peter-souris-wwii-1942"
              caption="1942 WWII Draft Registration Card for Pete E. Souris — showing 1210 W. 5th Ave. and handwritten birthplace 'Cythira, Greece' in Box 6."
              onOpen={onOpenArtifact}
            />

            <p>
              Meanwhile, in 1921,{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('george-spaliaras')}
                className="font-semibold text-spaliaras underline decoration-spaliaras/40 underline-offset-4"
              >
                George Spaliaras
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('sirmo-spaliaras')}
                className="font-semibold text-spaliaras underline decoration-spaliaras/40 underline-offset-4"
              >
                Sirmo (Selberis) Spaliaras
              </button>{' '}
              arrived in Gary from <strong>Lousika, near Patras, Achaea, Greece</strong>. George retired from American Bridge Co. and played in Gary&rsquo;s 1st Local Greek Band, while Sirmo helped lead WWII Mothers Unit 109—raising daughter{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('goldie-spaliaras')}
                className="font-semibold text-spaliaras underline decoration-spaliaras/40 underline-offset-4"
              >
                Goldie Spaliaras
              </button>
              , who would become Celeste&rsquo;s mother.
            </p>
          </section>

          <hr className="my-12 border-stone" />

          {/* CHAPTER IV — BOXING */}
          <section id="ch-4" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-souris">
              Chapter IV · Pre-War Ring Career
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink">
              Ring Wars: The Welterweight from Gary
            </h3>
            <p className="drop-cap drop-cap-souris">
              Before Europe called,{' '}
              <button
                type="button"
                onClick={() => onSelectPerson('steve-p-souris')}
                className="font-semibold text-souris underline decoration-souris/40 underline-offset-4"
              >
                Steve Peter Souris
              </button>{' '}
              worked at Carnegie-Illinois Steel and boxed his way across the Midwest. At 5&rsquo;8&rdquo; and 147 pounds, he captured <strong>three Golden Gloves championships</strong> and turned professional at age 18 with a TKO win at Chicago&rsquo;s Marigold Gardens on November 30, 1936—building a verified pro record of <strong>7 wins (4 by KO/TKO), 2 losses, and 1 draw</strong> before enlisting in the U.S. Army in Chicago on July 31, 1941.
            </p>

            {/* Collapsible 10-Bout Pro Boxing Record Table */}
            <div className="print-break-avoid my-6 overflow-hidden rounded-2xl border border-stone bg-parchment font-sans">
              <button
                type="button"
                onClick={() => setBoxingOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-3 bg-parchment-deep/80 px-5 py-3.5 text-left transition-colors hover:bg-parchment-deep"
              >
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-souris" />
                  <div>
                    <div className="font-display text-lg font-semibold text-ink">
                      Complete 10-Bout Pro Welterweight Boxing Record (7–2–1, 4 KOs)
                    </div>
                    <div className="font-mono text-[10px] text-sepia">
                      BoxRec ID 157160 · Nov 30, 1936 – Apr 5, 1940 · Chicago, Hammond &amp; Milwaukee
                    </div>
                  </div>
                </div>
                <span className="no-print rounded-full border border-stone bg-parchment-card p-1 text-sepia">
                  {boxingOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {boxingOpen && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-y border-stone bg-parchment font-mono text-[10px] uppercase tracking-wider text-sepia">
                        <th className="px-4 py-2.5">Date</th>
                        <th className="px-4 py-2.5">Opponent</th>
                        <th className="px-4 py-2.5">Venue</th>
                        <th className="px-4 py-2.5">Result</th>
                        <th className="px-4 py-2.5">Method / Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone/60">
                      {BOXING_BOUTS.map((b, idx) => (
                        <tr key={idx} className="hover:bg-parchment-card/80">
                          <td className="px-4 py-2.5 font-mono text-[11px] text-sepia whitespace-nowrap">
                            {b.date}
                          </td>
                          <td className="px-4 py-2.5 font-medium text-ink">{b.opponent}</td>
                          <td className="px-4 py-2.5 text-sepia">{b.venue}</td>
                          <td className="px-4 py-2.5">
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                b.result === 'WIN'
                                  ? 'bg-[#EAF2EC] text-[#265B3A]'
                                  : b.result === 'LOSS'
                                    ? 'bg-[#F8E6E6] text-[#9E2A2B]'
                                    : 'bg-[#EFE9DD] text-[#524B42]'
                              }`}
                            >
                              {b.result}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-sepia">
                            <strong className="text-ink">{b.method}</strong>
                            {b.note ? ` — ${b.note}` : ''}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          <hr className="my-12 border-stone" />

          {/* CHAPTER V — WWII & POW */}
          <section id="ch-5" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-pow">
              Chapter V · Eighth Air Force &amp; Stalag Luft III
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink">
              Triangle K, Black Week &amp; the Long March
            </h3>
            <p className="drop-cap drop-cap-pow">
              Earning his USAAF Bombardier wings and Second Lieutenant&rsquo;s bars in 1942, <strong>2nd Lt. Steve P. Souris</strong> (ASN <code>0-738592</code>) joined the <strong>525th Bombardment Squadron, 379th Bombardment Group (&ldquo;Triangle K&rdquo;)</strong> at <strong>RAF Kimbolton</strong>, Cambridgeshire, England. Between September 9 and October 9, 1943, he flew <strong>eight heavy-bomber combat missions</strong> in a single intense month—confirmed by the 379th Bomb Group Association&rsquo;s June 18, 2004 reply to his daughter Paulette (Search #1203).
            </p>

            {/* Complete 8-Mission Combat Log */}
            <div className="print-break-avoid my-6 overflow-hidden rounded-2xl border border-stone bg-parchment font-sans">
              <div className="flex items-center justify-between gap-2 border-b border-stone bg-parchment-deep/80 px-5 py-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-pow" />
                  <span className="font-display text-lg font-semibold text-ink">
                    8-Mission Combat Log — 525th BS / 379th BG (Sep 9 – Oct 9, 1943)
                  </span>
                </div>
                <span className="font-mono text-[10px] text-sepia">RAF Kimbolton (Station 117)</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone bg-parchment font-mono text-[10px] uppercase tracking-wider text-sepia">
                      <th className="px-4 py-2.5">Mission</th>
                      <th className="px-4 py-2.5">Date</th>
                      <th className="px-4 py-2.5">Target</th>
                      <th className="px-4 py-2.5">Aircraft</th>
                      <th className="px-4 py-2.5">Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone/60">
                    {COMBAT_MISSIONS.map((m) => (
                      <tr
                        key={m.missionNumber}
                        className={m.isFinal ? 'bg-[#FDF3F3] font-medium' : 'hover:bg-parchment-card/80'}
                      >
                        <td className="px-4 py-2.5 font-mono font-semibold text-ink">
                          #{m.missionNumber}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-sepia whitespace-nowrap">
                          {m.date}
                        </td>
                        <td className="px-4 py-2.5 text-ink">
                          {m.target}{' '}
                          <span className="text-sepia">({m.country})</span>
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-sepia">
                          {m.aircraft}
                        </td>
                        <td className={`px-4 py-2.5 ${m.isFinal ? 'text-pow font-semibold' : 'text-sepia'}`}>
                          {m.outcome}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p>
              On <strong>October 9, 1943</strong>—Day 2 of the Eighth Air Force&rsquo;s legendary <em>&ldquo;Black Week&rdquo;</em>—Steve climbed into the plexiglass nose of brand-new Douglas-built <strong>B-17G-10-DL #42-37728 (FR-G)</strong> for Mission #36 to the Arado aircraft plant at <strong>Anklam, Germany</strong>. Forty-nine minutes after releasing bombs from 13,600 feet without fighter escort, flak brought #42-37728 down near <strong>Odense, Denmark at 12:35 hours</strong> (<strong>MACR #1045</strong>). While neighboring wing crews suffered devastating fatalities, <strong>all ten men aboard Lash &amp; Souris&rsquo;s Fortress survived</strong> as prisoners of war.
            </p>

            <InlineSnippet
              artifactId="art-macr-1045"
              caption="Missing Air Crew Report #1045 Cover Sheet (NARA RG 92, NAID 90900598) — handwritten '/ 6' marks a 6-page report."
              onOpen={onOpenArtifact}
            />

            {/* Complete 10-Man B-17G #42-37728 Crew Table */}
            <div className="print-break-avoid my-6 overflow-hidden rounded-2xl border border-stone bg-parchment font-sans">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone bg-parchment-deep/80 px-5 py-3">
                <div className="font-display text-lg font-semibold text-ink">
                  Complete 10-Man Crew — B-17G-10-DL #42-37728 (&ldquo;FR-G&rdquo;) · Oct 9, 1943
                </div>
                <span className="rounded-full bg-[#EAF2EC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#265B3A]">
                  10 of 10 Survived (All POW)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone bg-parchment font-mono text-[10px] uppercase tracking-wider text-sepia">
                      <th className="px-4 py-2.5">Position</th>
                      <th className="px-4 py-2.5">Name</th>
                      <th className="px-4 py-2.5">Rank</th>
                      <th className="px-4 py-2.5">Serial No.</th>
                      <th className="px-4 py-2.5">Hometown</th>
                      <th className="px-4 py-2.5">POW Camp(s)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone/60">
                    {B17_CREW.map((c) => (
                      <tr
                        key={c.serial}
                        className={c.isSteve ? 'bg-[#FDF3F3] font-semibold' : 'hover:bg-parchment-card/80'}
                      >
                        <td className="px-4 py-2.5 text-sepia">{c.position}</td>
                        <td className={`px-4 py-2.5 ${c.isSteve ? 'text-pow' : 'text-ink font-medium'}`}>
                          {c.name}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-sepia">{c.rank}</td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-sepia">{c.serial}</td>
                        <td className="px-4 py-2.5 text-sepia">{c.hometown}</td>
                        <td className="px-4 py-2.5 text-sepia">{c.powCamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p>
              Held for eighteen months at <strong>Stalag Luft III</strong> in Sagan (Żagań, Poland)—recalled by Paulette as Center Compound—Steve earned enduring family renown for <strong>&ldquo;7 daring escapes.&rdquo;</strong> On the freezing night of <strong>January 27, 1945</strong>, as Soviet artillery rumbled twenty kilometers east, the Luftwaffe marched the prisoners out into a sub-zero blizzard on the infamous <strong>&ldquo;Long March,&rdquo;</strong> moving Steve via <strong>Stalag XIII-D (Nuremberg-Langwasser)</strong> to <strong>Stalag VII-A (Moosburg, Bavaria)</strong>, where General Patton&rsquo;s 14th Armored Division tore open the gates on <strong>April 29, 1945</strong>.
            </p>
          </section>

          <hr className="my-12 border-stone" />

          {/* CHAPTER VI — POST-WAR & OPEN RESEARCH LEADS */}
          <section id="ch-6" className="scroll-mt-24 space-y-5 font-serif text-[17px] leading-[1.82] text-ink/95">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-hasara">
              Chapter VI · Home Front, Legacy &amp; Next Discoveries
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink">
              Souris Bros Gulf, Bradenton Twilight &amp; Open Research Leads
            </h3>
            <p className="drop-cap">
              Home from Bavaria, Steve Souris rolled up his sleeves as a candy maker in his father&rsquo;s West 5th Avenue wholesale store and married <strong>Goldie Spaliaras</strong> on <strong>April 24, 1950</strong>. Later, partnering with his younger WWII-veteran brother Manuel, he co-owned <strong>Souris Bros Gulf Service Station</strong> at <strong>3651 W. 4th Ave.</strong> (1958–c.1966). Though Goldie passed far too soon in June 1970, Steve watched Celeste, Paulette, and Peter build loving families—and saw Celeste unite with Lawrence &ldquo;Larry&rdquo; Hasara.
            </p>
            <p>
              Both grandfathers lived into their nineties in Bradenton, Florida: Steve George Hasara passed away January 9, 2000 at age 93 (buried in Merrillville, IN), and 2nd Lt. Steve Peter Souris passed away on <strong>April 29, 2010</strong> at age 92—sixty-five years to the exact day after his liberation at Moosburg—and was laid to rest with full military honors at Florida National Cemetery in Bushnell.
            </p>

            {/* Dedicated Open Research Leads Callout Box */}
            <div className="print-break-avoid mt-10 rounded-3xl border-2 border-dashed border-amber-500/75 bg-[#FDF7EB] p-6 font-sans sm:p-8">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-800">
                    Dedicated Archivist Roadmap · Next Breakthroughs
                  </div>
                  <h4 className="mt-0.5 font-display text-2xl font-semibold text-ink">
                    Open Research Leads to Verify
                  </h4>
                  <p className="mt-1 text-xs text-sepia">
                    Every hypothesis below is separated transparently from proven facts so future research picks up cleanly without guesswork.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {OPEN_RESEARCH_LEADS.map((lead) => {
                  const st = LINEAGE_STYLES[lead.lineage];
                  return (
                    <div
                      key={lead.id}
                      className="flex flex-col justify-between rounded-2xl border border-amber-300/80 bg-parchment-card p-4 shadow-sm"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${st.badgeBg} ${st.badgeText}`}
                          >
                            {st.label}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-amber-800">
                            {lead.status}
                          </span>
                        </div>
                        <h5 className="mt-2 font-serif text-sm font-semibold leading-snug text-ink">
                          {lead.title}
                        </h5>
                        <p className="mt-1.5 text-xs leading-relaxed text-sepia">{lead.summary}</p>
                      </div>

                      <div className="mt-3 border-t border-stone/70 pt-2.5 text-[11px]">
                        <div className="text-ink">
                          <strong>Next step:</strong> {lead.nextStep}
                        </div>
                        {lead.sourceUrl && (
                          <a
                            href={lead.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-hasara hover:underline"
                          >
                            <span>{lead.sourceLabel ?? 'Open Archive Record'}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
