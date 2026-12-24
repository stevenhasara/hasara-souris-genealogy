import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Compass,
  Grid,
  Info,
  Maximize2,
  RotateCcw,
  Users,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import {
  HASARA_SEVEN_CHILDREN_IDS,
  PEOPLE_BY_ID,
  SOURIS_THREE_CHILDREN_IDS
} from '../data/people';
import { LINEAGE_STYLES } from '../utils/lineage';

interface TreeViewProps {
  selectedPersonId: string | null;
  onSelectPerson: (personId: string) => void;
}

interface FanWedge {
  id: string;
  personId?: string;
  ring: 1 | 2 | 3;
  startDeg: number;
  endDeg: number;
  rInner: number;
  rOuter: number;
  title: string;
  subtitle: string;
  tag?: string;
  fill: string;
  hoverFill: string;
  stroke: string;
  textColor: string;
  isLead?: boolean;
  isPlaceholder?: boolean;
  isPow?: boolean;
}

function polarToCartesian(r: number, deg: number): { x: number; y: number } {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: +(r * Math.cos(rad)).toFixed(2),
    y: +(r * Math.sin(rad)).toFixed(2)
  };
}

function describeAnnularWedge(
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarToCartesian(rOuter, startDeg);
  const p2 = polarToCartesian(rOuter, endDeg);
  const p3 = polarToCartesian(rInner, endDeg);
  const p4 = polarToCartesian(rInner, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    'Z'
  ].join(' ');
}

/**
 * Generates an SVG arc path specifically oriented so <textPath> always reads
 * left-to-right (never upside-down on the bottom half of the circle).
 */
function describeTextArc(r: number, startDeg: number, endDeg: number): string {
  const midDeg = (startDeg + endDeg) / 2;
  const isBottomHalf = midDeg > 90 && midDeg < 270;
  const pad = 2;
  const a1 = startDeg + pad;
  const a2 = endDeg - pad;
  if (isBottomHalf) {
    const start = polarToCartesian(r, a2);
    const end = polarToCartesian(r, a1);
    return `M ${start.x} ${start.y} A ${r} ${r} 0 0 0 ${end.x} ${end.y}`;
  }
  const start = polarToCartesian(r, a1);
  const end = polarToCartesian(r, a2);
  return `M ${start.x} ${start.y} A ${r} ${r} 0 0 1 ${end.x} ${end.y}`;
}

export const TreeView: React.FC<TreeViewProps> = ({ selectedPersonId, onSelectPerson }) => {
  const [mode, setMode] = useState<'fan' | 'pedigree'>('fan');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [extendedTab, setExtendedTab] = useState<'souris-gen1' | 'hasara-gen1' | 'lukacs-gen1'>(
    'souris-gen1'
  );

  const dragRef = useRef({ x: 0, y: 0, px: 0, py: 0, moved: false });

  const wedges = useMemo<FanWedge[]>(() => {
    const ring1: FanWedge[] = [
      // Right Hemisphere: Celeste Souris's Parents (0°–180°)
      {
        id: 'w-steve-souris',
        personId: 'steve-p-souris',
        ring: 1,
        startDeg: 0,
        endDeg: 90,
        rInner: 124,
        rOuter: 234,
        title: 'Steve Peter Souris',
        subtitle: '1918 – 2010 · Gary, IN',
        tag: 'B-17G Bombardier · POW',
        fill: '#DCE5F2',
        hoverFill: '#CDDCEF',
        stroke: '#FAF6EE',
        textColor: '#1B345E',
        isPow: true
      },
      {
        id: 'w-goldie-spaliaras',
        personId: 'goldie-spaliaras',
        ring: 1,
        startDeg: 90,
        endDeg: 180,
        rInner: 124,
        rOuter: 234,
        title: 'Goldie Spaliaras',
        subtitle: 'c. 1924 – 1970 · Gary, IN',
        tag: 'm. Apr 24, 1950',
        fill: '#E6ECD7',
        hoverFill: '#DBE4C6',
        stroke: '#FAF6EE',
        textColor: '#414D21'
      },
      // Left Hemisphere: Lawrence "Larry" Hasara's Parents (180°–360°)
      {
        id: 'w-mary-lukacs',
        personId: 'mary-lukacs',
        ring: 1,
        startDeg: 180,
        endDeg: 270,
        rInner: 124,
        rOuter: 234,
        title: 'Mary Marcella Lukacs',
        subtitle: '1911 – 1984 · Youngstown, OH',
        tag: '7 Hasara Children',
        fill: '#F4E3DA',
        hoverFill: '#EED6C9',
        stroke: '#FAF6EE',
        textColor: '#7E391F'
      },
      {
        id: 'w-steve-hasara',
        personId: 'steve-george-hasara',
        ring: 1,
        startDeg: 270,
        endDeg: 360,
        rInner: 124,
        rOuter: 234,
        title: 'Steve George Hasara',
        subtitle: '1906 – 2000 · Homestead, PA',
        tag: 'Steel Mill Crane Operator',
        fill: '#DBE9EC',
        hoverFill: '#CCE0E5',
        stroke: '#FAF6EE',
        textColor: '#1E4350'
      }
    ];

    const ring2: FanWedge[] = [
      // Souris Grandparents (0°–90°)
      {
        id: 'w-peter-souris',
        personId: 'peter-e-souris',
        ring: 2,
        startDeg: 0,
        endDeg: 45,
        rInner: 240,
        rOuter: 358,
        title: 'Peter E. Souris',
        subtitle: '1881 – 1956 · Greece / TX / Gary',
        tag: 'Wholesale Candy Store',
        fill: '#E7EEF7',
        hoverFill: '#D7E3F3',
        stroke: '#FAF6EE',
        textColor: '#213D6B'
      },
      {
        id: 'w-persephone-souris',
        personId: 'persephone-souris',
        ring: 2,
        startDeg: 45,
        endDeg: 90,
        rInner: 240,
        rOuter: 358,
        title: 'Persephone Souris',
        subtitle: 'c. 1890 – 1969 · Greece',
        tag: '1210 W. 5th Ave.',
        fill: '#EDF2F9',
        hoverFill: '#DEE8F5',
        stroke: '#FAF6EE',
        textColor: '#213D6B'
      },
      // Spaliaras Grandparents (90°–180°)
      {
        id: 'w-george-spaliaras',
        personId: 'george-spaliaras',
        ring: 2,
        startDeg: 90,
        endDeg: 135,
        rInner: 240,
        rOuter: 358,
        title: 'George Spaliaras',
        subtitle: 'c. 1893 – 1964 · Lousika, Greece',
        tag: 'Arrived Gary 1921',
        fill: '#EEF2E4',
        hoverFill: '#E1E9D1',
        stroke: '#FAF6EE',
        textColor: '#485624'
      },
      {
        id: 'w-sirmo-spaliaras',
        personId: 'sirmo-spaliaras',
        ring: 2,
        startDeg: 135,
        endDeg: 180,
        rInner: 240,
        rOuter: 358,
        title: 'Sirmo Selberis',
        subtitle: '? – 1971 · Lousika, Greece',
        tag: 'Spaliaras · WWII Mothers',
        fill: '#F2F5EA',
        hoverFill: '#E5ECD6',
        stroke: '#FAF6EE',
        textColor: '#485624'
      },
      // Lukacs Grandparents (180°–270°)
      {
        id: 'w-martha-lukacs',
        personId: 'martha-lukacs',
        ring: 2,
        startDeg: 180,
        endDeg: 225,
        rInner: 240,
        rOuter: 358,
        title: 'Martha Lukacs',
        subtitle: 'c. 1890 – ? · Hungary',
        tag: '1940 Gary Census',
        fill: '#F9EEE8',
        hoverFill: '#F3DFD4',
        stroke: '#FAF6EE',
        textColor: '#8A4024'
      },
      {
        id: 'w-john-lukacs',
        personId: 'john-m-lukacs',
        ring: 2,
        startDeg: 225,
        endDeg: 270,
        rInner: 240,
        rOuter: 358,
        title: 'John M. Lukacs',
        subtitle: 'c. 1887 – ? · Hungary',
        tag: '1950 Household · Shearer',
        fill: '#F6E9E2',
        hoverFill: '#EED8CC',
        stroke: '#FAF6EE',
        textColor: '#8A4024'
      },
      // Hasara Grandparents (270°–360°)
      {
        id: 'w-anna-pohar',
        personId: 'anna-pohar',
        ring: 2,
        startDeg: 270,
        endDeg: 315,
        rInner: 240,
        rOuter: 358,
        title: 'Anna Pohar',
        subtitle: '1888 – 1947 · Hungary',
        tag: '8 Children · Gary',
        fill: '#ECF3F5',
        hoverFill: '#DCEAEF',
        stroke: '#FAF6EE',
        textColor: '#1E4350'
      },
      {
        id: 'w-john-hasara',
        personId: 'john-hasara',
        ring: 2,
        startDeg: 315,
        endDeg: 360,
        rInner: 240,
        rOuter: 358,
        title: 'John George Hasara',
        subtitle: '1880 – 1955 · Tulčík, Slovakia',
        tag: 'SS Vaderland 1903',
        fill: '#E4EFF2',
        hoverFill: '#D3E5EA',
        stroke: '#FAF6EE',
        textColor: '#1E4350'
      }
    ];

    // Ring 3 (16 sectors of 22.5° each) — Unverified Leads clearly badged + quiet archival horizon
    const ring3: FanWedge[] = [];
    for (let i = 0; i < 16; i++) {
      const startDeg = i * 22.5;
      const endDeg = (i + 1) * 22.5;

      if (i === 15) {
        // 337.5°–360° (above John George Hasara): János Haszara (1856) — UNVERIFIED LEAD
        ring3.push({
          id: 'w-lead-janos',
          personId: 'janos-haszara-1856',
          ring: 3,
          startDeg,
          endDeg,
          rInner: 364,
          rOuter: 472,
          title: 'János Haszara',
          subtitle: 'b. 1856 · UNVERIFIED LEAD',
          fill: '#FDF1DC',
          hoverFill: '#FBE4BD',
          stroke: '#C77D1A',
          textColor: '#8B4D0A',
          isLead: true
        });
      } else if (i === 14) {
        // 315°–337.5° (above John George Hasara): Mária Fedor (1859) — UNVERIFIED LEAD
        ring3.push({
          id: 'w-lead-maria',
          personId: 'maria-fedor-1859',
          ring: 3,
          startDeg,
          endDeg,
          rInner: 364,
          rOuter: 472,
          title: 'Mária Fedor',
          subtitle: 'b. 1859 · UNVERIFIED LEAD',
          fill: '#FDF1DC',
          hoverFill: '#FBE4BD',
          stroke: '#C77D1A',
          textColor: '#8B4D0A',
          isLead: true
        });
      } else if (i === 0) {
        // 0°–22.5° (above Peter E. Souris): Open Lead — 1944 Hammond Naturalization
        ring3.push({
          id: 'w-lead-peter-nat',
          personId: 'peter-e-souris',
          ring: 3,
          startDeg,
          endDeg,
          rInner: 364,
          rOuter: 472,
          title: '1944 Nat. Lead',
          subtitle: 'Cythira, Greece?',
          fill: '#EEF2F8',
          hoverFill: '#E0E8F5',
          stroke: '#7B93BA',
          textColor: '#36507A',
          isLead: true
        });
      } else {
        // Serene archival outer horizon wedges (matching frame1_tree.jpg fade-out aesthetic)
        const quadrantFill =
          i < 4
            ? '#F3F5F8'
            : i < 8
              ? '#F4F5EE'
              : i < 12
                ? '#F8F2EE'
                : '#F1F5F6';
        ring3.push({
          id: `w-open-${i}`,
          ring: 3,
          startDeg,
          endDeg,
          rInner: 364,
          rOuter: 454,
          title: '',
          subtitle: '',
          fill: quadrantFill,
          hoverFill: '#EFEAE0',
          stroke: '#FAF6EE',
          textColor: '#9A9081',
          isPlaceholder: true
        });
      }
    }

    return [...ring1, ...ring2, ...ring3];
  }, []);

  const handleSvgWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // CRITICAL SCROLL RULE: Only intercept wheel zoom when Ctrl or Meta is held!
    // Normal mouse wheel scrolls the page smoothly and natively.
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.88;
      setZoom((z) => Math.max(0.65, Math.min(2.4, +(z * factor).toFixed(2))));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    setIsDragging(true);
    dragRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    setPan({ x: dragRef.current.px + dx, y: dragRef.current.py + dy });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePersonClick = (personId: string) => {
    if (dragRef.current.moved) return;
    onSelectPerson(personId);
  };

  const resetChart = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const hasaraSeven = HASARA_SEVEN_CHILDREN_IDS.map((id) => PEOPLE_BY_ID[id]).filter(Boolean);
  const sourisThree = SOURIS_THREE_CHILDREN_IDS.map((id) => PEOPLE_BY_ID[id]).filter(Boolean);

  const extendedGroups = {
    'souris-gen1': {
      title: 'Peter Emanuel & Persephone Souris — 5 Children',
      subtitle: 'Born in Texas (1915–17) and Gary, Indiana (1918–24)',
      ids: [
        'sophie-souris-kambesis',
        'mary-souris-turpa',
        'steve-p-souris',
        'irene-k-souris-turpa',
        'manuel-p-souris'
      ]
    },
    'hasara-gen1': {
      title: 'John George & Anna (Pohar) Hasara — 5 Documented Children (of 8)',
      subtitle: 'Born in Homestead/Munhall, PA before moving to Gary in 1920',
      ids: [
        'mary-h-suzich',
        'steve-george-hasara',
        'anna-albertine-hasara',
        'agnes-hasara-steffus',
        'margaret-hasara-skolak'
      ]
    },
    'lukacs-gen1': {
      title: 'John M. & Martha Lukacs — Known Children in Gary Censuses',
      subtitle: 'Living side-by-side in 1940 and sharing 321 Monroe St. in 1950',
      ids: ['mary-lukacs', 'theresa-lukacs']
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      {/* Editorial Intro Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-stone pb-5 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-hasara">
            360° Archival Pedigree · Root Couple Centered
          </div>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Lawrence &ldquo;Larry&rdquo; Hasara &amp; Celeste Souris
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-sepia">
            Click any ancestor wedge or family card to open their archival dossier—complete with stories, primary FamilySearch &amp; NARA sources, and zoomable document scans.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-stone bg-parchment-card p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setMode('fan')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                mode === 'fan' ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>360° Fan Chart</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('pedigree')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                mode === 'pedigree' ? 'bg-ink text-parchment' : 'text-sepia hover:text-ink'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>Lineage Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lineage Color Legend */}
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-sepia">
        {(
          [
            { key: 'hasara', label: 'Hasara (Slovakia → PA → Gary)' },
            { key: 'lukacs', label: 'Lukacs (Hungary → OH → Gary)' },
            { key: 'souris', label: 'Souris (Greece → TX → Gary)' },
            { key: 'spaliaras', label: 'Spaliaras (Lousika, Greece → Gary)' },
            { key: 'pow', label: 'WWII B-17G / POW' }
          ] as const
        ).map(({ key, label }) => (
          <span key={key} className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${LINEAGE_STYLES[key].dotBg}`} />
            <span>{label}</span>
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5 text-amber-800">
          <span className="h-2.5 w-2.5 rounded-full border border-dashed border-amber-600 bg-amber-100" />
          <span>Dashed = Unverified Lead</span>
        </span>
      </div>

      {mode === 'fan' ? (
        /* 360° Interactive SVG Fan Chart Stage */
        <div
          onWheel={handleSvgWheel}
          className="relative overflow-hidden rounded-3xl border border-stone bg-parchment-card shadow-archival"
        >
          {/* Hemisphere Corner Labels */}
          <div className="pointer-events-none absolute left-4 top-4 z-10 hidden rounded-full border border-hasara/25 bg-parchment/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-hasara backdrop-blur-sm sm:block">
            ← Paternal · Hasara &amp; Lukacs
          </div>
          <div className="pointer-events-none absolute right-4 top-4 z-10 hidden rounded-full border border-souris/25 bg-parchment/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-souris backdrop-blur-sm sm:block">
            Maternal · Souris &amp; Spaliaras →
          </div>

          <div className="flex min-h-[430px] w-full items-center justify-center p-2 sm:min-h-[640px] sm:p-4 lg:min-h-[710px]">
            <svg
              viewBox="-515 -515 1030 1030"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`h-auto w-full max-w-[780px] select-none touch-pan-y ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              role="img"
              aria-label="360 degree ancestor fan chart centered on Lawrence Larry Hasara and Celeste Souris"
            >
              <defs>
                {/* Text arc paths for Ring 1 & Ring 2 wedges */}
                {wedges
                  .filter((w) => w.ring === 1 || w.ring === 2)
                  .map((w) => {
                    const midR = (w.rInner + w.rOuter) / 2;
                    const midDeg = (w.startDeg + w.endDeg) / 2;
                    const isBottom = midDeg > 90 && midDeg < 270;
                    const rTitle = isBottom ? midR - 14 : midR + 14;
                    const rSub = isBottom ? midR + 6 : midR - 6;
                    const rTag = isBottom ? midR + 24 : midR - 24;
                    return (
                      <React.Fragment key={`defs-${w.id}`}>
                        <path id={`arc-title-${w.id}`} d={describeTextArc(rTitle, w.startDeg, w.endDeg)} />
                        <path id={`arc-sub-${w.id}`} d={describeTextArc(rSub, w.startDeg, w.endDeg)} />
                        <path id={`arc-tag-${w.id}`} d={describeTextArc(rTag, w.startDeg, w.endDeg)} />
                      </React.Fragment>
                    );
                  })}
              </defs>

              <g
                transform={`translate(${pan.x} ${pan.y}) scale(${zoom})`}
                style={{ transition: isDragging ? 'none' : 'transform 180ms ease-out' }}
              >
                {/* Decorative faint outer archival horizon rings (inspired by frame1_tree.jpg) */}
                <circle
                  cx={0}
                  cy={0}
                  r={496}
                  fill="none"
                  stroke="#E8DFCF"
                  strokeWidth={1}
                  strokeDasharray="3 5"
                />
                <circle cx={0} cy={0} r={478} fill="none" stroke="#ECE4D5" strokeWidth={0.8} />

                {/* Concentric Ancestor Wedges (Rings 1, 2, 3) */}
                {wedges.map((w) => {
                  const isSelected = !!w.personId && selectedPersonId === w.personId;
                  const isHovered = hoveredId === w.id;
                  const midDeg = (w.startDeg + w.endDeg) / 2;

                  // Radial label coordinates for Ring 3
                  const rMid3 = (w.rInner + w.rOuter) / 2;
                  const pMid3 = polarToCartesian(rMid3, midDeg);
                  const isLeftSide = midDeg > 180;
                  const radialRot = isLeftSide ? midDeg - 270 : midDeg - 90;

                  return (
                    <g
                      key={w.id}
                      onMouseEnter={() => setHoveredId(w.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => w.personId && handlePersonClick(w.personId)}
                      className={w.personId ? 'cursor-pointer' : ''}
                    >
                      <path
                        d={describeAnnularWedge(w.rInner, w.rOuter, w.startDeg, w.endDeg)}
                        fill={isHovered || isSelected ? w.hoverFill : w.fill}
                        stroke={isSelected ? '#1F1C18' : w.stroke}
                        strokeWidth={isSelected ? 2.6 : w.isLead ? 1.8 : 2.2}
                        strokeDasharray={w.isLead ? '5 4' : undefined}
                        className="transition-colors duration-150"
                      />

                      {/* Curved Text for Ring 1 & Ring 2 */}
                      {(w.ring === 1 || w.ring === 2) && (
                        <>
                          <text
                            fill={w.textColor}
                            fontFamily="'Cormorant Garamond', Georgia, serif"
                            fontSize={w.ring === 1 ? 20 : 15.5}
                            fontWeight={600}
                            letterSpacing="0.01em"
                            className="pointer-events-none"
                          >
                            <textPath
                              href={`#arc-title-${w.id}`}
                              startOffset="50%"
                              textAnchor="middle"
                            >
                              {w.title}
                            </textPath>
                          </text>
                          <text
                            fill={w.textColor}
                            fillOpacity={0.82}
                            fontFamily="'JetBrains Mono', monospace"
                            fontSize={w.ring === 1 ? 10.5 : 9.2}
                            className="pointer-events-none"
                          >
                            <textPath
                              href={`#arc-sub-${w.id}`}
                              startOffset="50%"
                              textAnchor="middle"
                            >
                              {w.subtitle}
                            </textPath>
                          </text>
                          {w.tag && (
                            <text
                              fill={w.isPow ? '#9E2A2B' : w.textColor}
                              fillOpacity={w.isPow ? 0.96 : 0.72}
                              fontFamily="'Plus Jakarta Sans', sans-serif"
                              fontSize={w.ring === 1 ? 9.8 : 8.5}
                              fontWeight={w.isPow ? 700 : 500}
                              className="pointer-events-none"
                            >
                              <textPath
                                href={`#arc-tag-${w.id}`}
                                startOffset="50%"
                                textAnchor="middle"
                              >
                                {w.tag}
                              </textPath>
                            </text>
                          )}
                        </>
                      )}

                      {/* Radial Text for Ring 3 Documented Leads */}
                      {w.ring === 3 && !w.isPlaceholder && (
                        <g
                          transform={`translate(${pMid3.x} ${pMid3.y}) rotate(${radialRot})`}
                          className="pointer-events-none"
                        >
                          <text
                            x={0}
                            y={-4}
                            textAnchor="middle"
                            fill={w.textColor}
                            fontFamily="'Cormorant Garamond', Georgia, serif"
                            fontSize={12.5}
                            fontWeight={700}
                          >
                            {w.title}
                          </text>
                          <text
                            x={0}
                            y={9}
                            textAnchor="middle"
                            fill={w.textColor}
                            fontFamily="'JetBrains Mono', monospace"
                            fontSize={7.3}
                            fontWeight={600}
                          >
                            {w.subtitle}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* =========================================================
                    CENTER MEDALLION — ROOT COUPLE:
                    Lawrence "Larry" Hasara & Celeste Souris
                   ========================================================= */}
                {/* Left Semicircle: Lawrence "Larry" Hasara */}
                <g
                  onClick={() => handlePersonClick('lawrence-hasara')}
                  onMouseEnter={() => setHoveredId('root-larry')}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer"
                >
                  <path
                    d="M 0 -116 A 116 116 0 0 0 0 116 Z"
                    fill={
                      selectedPersonId === 'lawrence-hasara' || hoveredId === 'root-larry'
                        ? '#CFE2E7'
                        : '#E4EFF2'
                    }
                    stroke={selectedPersonId === 'lawrence-hasara' ? '#1F1C18' : '#2B5B6C'}
                    strokeWidth={selectedPersonId === 'lawrence-hasara' ? 3 : 2}
                    className="transition-colors"
                  />
                  <text
                    x={-63}
                    y={-18}
                    textAnchor="middle"
                    fill="#1E4350"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fontSize={16.5}
                    fontWeight={700}
                    className="pointer-events-none"
                  >
                    Lawrence
                  </text>
                  <text
                    x={-63}
                    y={1}
                    textAnchor="middle"
                    fill="#1E4350"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fontSize={13.5}
                    fontWeight={600}
                    fontStyle="italic"
                    className="pointer-events-none"
                  >
                    &ldquo;Larry&rdquo; Hasara
                  </text>
                  <text
                    x={-63}
                    y={21}
                    textAnchor="middle"
                    fill="#2B5B6C"
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize={8}
                    fontWeight={600}
                    className="pointer-events-none"
                  >
                    ROOT · PATERNAL
                  </text>
                </g>

                {/* Right Semicircle: Celeste Souris */}
                <g
                  onClick={() => handlePersonClick('celeste-souris')}
                  onMouseEnter={() => setHoveredId('root-celeste')}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer"
                >
                  <path
                    d="M 0 -116 A 116 116 0 0 1 0 116 Z"
                    fill={
                      selectedPersonId === 'celeste-souris' || hoveredId === 'root-celeste'
                        ? '#D1DFF1'
                        : '#E6ECF5'
                    }
                    stroke={selectedPersonId === 'celeste-souris' ? '#1F1C18' : '#26467A'}
                    strokeWidth={selectedPersonId === 'celeste-souris' ? 3 : 2}
                    className="transition-colors"
                  />
                  <text
                    x={62}
                    y={-15}
                    textAnchor="middle"
                    fill="#1B345E"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fontSize={17}
                    fontWeight={700}
                    className="pointer-events-none"
                  >
                    Celeste
                  </text>
                  <text
                    x={62}
                    y={4}
                    textAnchor="middle"
                    fill="#1B345E"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fontSize={15.5}
                    fontWeight={600}
                    fontStyle="italic"
                    className="pointer-events-none"
                  >
                    Souris
                  </text>
                  <text
                    x={62}
                    y={22}
                    textAnchor="middle"
                    fill="#26467A"
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize={8}
                    fontWeight={600}
                    className="pointer-events-none"
                  >
                    ROOT · MATERNAL
                  </text>
                </g>

                {/* Center Union Seal (&) */}
                <circle
                  cx={0}
                  cy={0}
                  r={13.5}
                  fill="#FFFDF9"
                  stroke="#D3C7B2"
                  strokeWidth={1.5}
                  className="pointer-events-none"
                />
                <text
                  x={0}
                  y={5.5}
                  textAnchor="middle"
                  fill="#B85D3B"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontSize={17.5}
                  fontWeight={600}
                  fontStyle="italic"
                  className="pointer-events-none"
                >
                  &amp;
                </text>
              </g>
            </svg>
          </div>

          {/* Floating Bottom Controls (matching reference frame1_tree.jpg!) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone/70 bg-parchment/80 px-4 py-2.5">
            <div className="flex items-center gap-1.5 text-[11px] text-sepia">
              <Info className="h-3.5 w-3.5 shrink-0 text-hasara" />
              <span>
                Click any person to open dossier · Drag chart to pan · Hold <kbd className="rounded border border-stone bg-parchment-card px-1 font-mono text-[10px]">Ctrl</kbd> + scroll or use buttons to zoom
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-full border border-stone bg-parchment-card px-1.5 py-1 shadow-pill">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}
                className="rounded-full p-1 text-sepia hover:bg-parchment-deep hover:text-ink"
                aria-label="Zoom out fan chart"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[44px] text-center font-mono text-[11px] font-medium text-ink">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.15).toFixed(2)))}
                className="rounded-full p-1 text-sepia hover:bg-parchment-deep hover:text-ink"
                aria-label="Zoom in fan chart"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <div className="mx-0.5 h-3.5 w-px bg-stone" />
              <button
                type="button"
                onClick={resetChart}
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-sepia hover:bg-parchment-deep hover:text-ink"
                title="Reset chart zoom & position"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Responsive Lineage Grid Mode (Mobile-friendly structured pedigree) */
        <div className="space-y-6 rounded-3xl border border-stone bg-parchment-card p-5 shadow-archival sm:p-8">
          {[
            {
              gen: 'Generation 0 · Root Couple',
              ids: ['lawrence-hasara', 'celeste-souris'],
              cols: 'sm:grid-cols-2'
            },
            {
              gen: 'Generation 1 · Parents',
              ids: ['steve-george-hasara', 'mary-lukacs', 'steve-p-souris', 'goldie-spaliaras'],
              cols: 'sm:grid-cols-2 lg:grid-cols-4'
            },
            {
              gen: 'Generation 2 · Grandparents',
              ids: [
                'john-hasara',
                'anna-pohar',
                'john-m-lukacs',
                'martha-lukacs',
                'peter-e-souris',
                'persephone-souris',
                'george-spaliaras',
                'sirmo-spaliaras'
              ],
              cols: 'sm:grid-cols-2 lg:grid-cols-4'
            },
            {
              gen: 'Generation 3 · Unverified Great-Grandparent Leads (Tulčík, Slovakia)',
              ids: ['janos-haszara-1856', 'maria-fedor-1859'],
              cols: 'sm:grid-cols-2'
            }
          ].map((row) => (
            <div key={row.gen}>
              <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-sepia">
                {row.gen}
              </h3>
              <div className={`grid grid-cols-1 gap-3 ${row.cols}`}>
                {row.ids.map((id) => {
                  const p = PEOPLE_BY_ID[id];
                  if (!p) return null;
                  const st = LINEAGE_STYLES[p.lineage];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectPerson(p.id)}
                      className={`rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-archival ${
                        p.confidence === 'lead'
                          ? 'border-dashed border-amber-500/80 bg-amber-50/70'
                          : 'border-stone bg-parchment'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${st.badgeBg} ${st.badgeText}`}
                        >
                          {st.label}
                        </span>
                        <span className="font-mono text-[10px] text-sepia">{p.displayYears}</span>
                      </div>
                      <div className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
                        {p.name}
                      </div>
                      <div className="mt-1 line-clamp-2 text-xs text-sepia">{p.summary}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===================================================================
          SIBLINGS & FAMILY HOUSEHOLDS (Native Scroll Section Below Chart)
         =================================================================== */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* The 7 Hasara Siblings */}
        <div className="rounded-3xl border border-stone bg-parchment-card p-6 shadow-archival lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-hasara">
                <Users className="h-3.5 w-3.5" />
                <span>Paternal Sibling Group · 7 Children</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                Children of Steve George Hasara &amp; Mary Lukacs
              </h3>
            </div>
            <span className="rounded-full border border-hasara/30 bg-[#E7F0F2] px-3 py-1 text-[11px] font-medium text-hasara">
              Stephen &amp; Ronald are SONS of Steve Sr. (Brothers of Larry)
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {hasaraSeven.map((sib, idx) => {
              const isRoot = sib.id === 'lawrence-hasara';
              return (
                <button
                  key={sib.id}
                  type="button"
                  onClick={() => onSelectPerson(sib.id)}
                  className={`group flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                    isRoot
                      ? 'border-hasara bg-[#E7F0F2]/75 shadow-sm'
                      : 'border-stone/90 bg-parchment hover:border-hasara/50 hover:bg-parchment-deep/70'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                      isRoot
                        ? 'bg-hasara text-parchment'
                        : 'border border-stone bg-parchment-card text-sepia'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-serif text-sm font-semibold text-ink group-hover:text-hasara">
                        {sib.shortName}
                      </span>
                      {isRoot && (
                        <span className="shrink-0 rounded-full bg-hasara px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-parchment">
                          Root
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-sepia">{sib.displayYears}</div>
                    <div className="mt-1 line-clamp-1 text-xs text-sepia">
                      {idx === 0 && 'Eldest child & only sister (1950 Telephone Operator)'}
                      {idx === 1 && 'Bishop Noll ’54 · Purdue EE · NASA/Lockheed'}
                      {idx === 2 && 'Bishop Noll ’54 & ’56 · Holy Trinity, Gary'}
                      {idx === 3 && 'Bishop Noll ’60 · 1950 Gary Census'}
                      {idx === 4 && 'Bishop Noll ’65 · Senior Portrait p. 128'}
                      {idx === 5 && 'Root Couple · m. Celeste Souris'}
                      {idx === 6 && 'Youngest of 7 · m. Elaine'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* The 3 Souris Children */}
        <div className="flex flex-col justify-between rounded-3xl border border-stone bg-parchment-card p-6 shadow-archival lg:col-span-4">
          <div>
            <div className="border-b border-stone pb-4">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-souris">
                <Award className="h-3.5 w-3.5" />
                <span>Maternal Sibling Group · 3 Children</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                Children of Steve P. Souris &amp; Goldie Spaliaras
              </h3>
            </div>

            <div className="mt-4 space-y-2.5">
              {sourisThree.map((sib, idx) => {
                const isRoot = sib.id === 'celeste-souris';
                return (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => onSelectPerson(sib.id)}
                    className={`group flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                      isRoot
                        ? 'border-souris bg-[#E6ECF5]/80 shadow-sm'
                        : 'border-stone/90 bg-parchment hover:border-souris/50 hover:bg-parchment-deep/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                        isRoot
                          ? 'bg-souris text-parchment'
                          : 'border border-stone bg-parchment-card text-sepia'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-serif text-sm font-semibold text-ink group-hover:text-souris">
                          {sib.name}
                        </span>
                        {isRoot && (
                          <span className="shrink-0 rounded-full bg-souris px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-parchment">
                            Root
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs text-sepia">
                        {idx === 0 && 'Root Couple · m. Lawrence "Larry" Hasara'}
                        {idx === 1 && 'm. Patrick Horrigan · 2004 379th BGA Search #1203'}
                        {idx === 2 && 'm. Lisa · named for grandfather Peter E. Souris'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unverified Lead Reminder Card */}
          <button
            type="button"
            onClick={() => onSelectPerson('janos-haszara-1856')}
            className="mt-5 flex items-start gap-2.5 rounded-2xl border border-dashed border-amber-500/80 bg-amber-50/80 p-3.5 text-left transition-colors hover:bg-amber-100/70"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div className="text-xs text-amber-950">
              <div className="font-semibold">Unverified Tulčík Lead (Ring 3)</div>
              <p className="mt-0.5 leading-snug text-amber-900/90">
                János Haszara (b. 1856) &amp; Mária Fedor (b. 1859) appear on Tree 273M-TRN; awaiting raw 1880 baptism film check.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Earlier Generation Siblings Explorer */}
      <section className="mt-6 rounded-3xl border border-stone bg-parchment-card p-6 shadow-archival">
        <div className="flex flex-col justify-between gap-3 border-b border-stone pb-4 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-sepia">
              Extended Household Context · Generation 1 Aunts &amp; Uncles
            </div>
            <h3 className="mt-0.5 font-display text-2xl font-semibold text-ink">
              {extendedGroups[extendedTab].title}
            </h3>
            <p className="text-xs text-sepia">{extendedGroups[extendedTab].subtitle}</p>
          </div>
          <div className="inline-flex flex-wrap gap-1 rounded-full border border-stone bg-parchment p-1">
            {(
              [
                { id: 'souris-gen1', label: 'Souris (5)' },
                { id: 'hasara-gen1', label: 'Hasara (5 of 8)' },
                { id: 'lukacs-gen1', label: 'Lukacs (2)' }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setExtendedTab(tab.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  extendedTab === tab.id
                    ? 'bg-ink text-parchment'
                    : 'text-sepia hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {extendedGroups[extendedTab].ids.map((id) => {
            const p = PEOPLE_BY_ID[id];
            if (!p) return null;
            const st = LINEAGE_STYLES[p.lineage];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPerson(p.id)}
                className="group rounded-2xl border border-stone/90 bg-parchment p-3.5 text-left transition-all hover:border-stone-dark hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`h-2 w-2 rounded-full ${st.dotBg}`} />
                  <Maximize2 className="h-3 w-3 text-sepia/50 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="mt-2 font-serif text-sm font-semibold leading-snug text-ink">
                  {p.shortName}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-sepia">{p.displayYears}</div>
                <div className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-sepia">
                  {p.summary}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
