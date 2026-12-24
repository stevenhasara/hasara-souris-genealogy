import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Maximize2,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Sparkles,
  User,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { ARTIFACTS, ARTIFACTS_BY_ID } from '../data/artifacts';
import { PEOPLE_BY_ID } from '../data/people';
import { BoundingBox } from '../types/genealogy';

interface ArtifactLightboxProps {
  artifactId: string | null;
  onClose: () => void;
  onSelectArtifact: (id: string) => void;
  onSelectPerson: (personId: string) => void;
}

const BOX_COLORS: Record<NonNullable<BoundingBox['accent']>, { border: string; bg: string; badge: string }> = {
  hasara: { border: '#2B5B6C', bg: 'rgba(43, 91, 108, 0.16)', badge: '#2B5B6C' },
  lukacs: { border: '#B85D3B', bg: 'rgba(184, 93, 59, 0.16)', badge: '#B85D3B' },
  souris: { border: '#26467A', bg: 'rgba(38, 70, 122, 0.16)', badge: '#26467A' },
  spaliaras: { border: '#6B7B3C', bg: 'rgba(107, 123, 60, 0.16)', badge: '#6B7B3C' },
  pow: { border: '#9E2A2B', bg: 'rgba(158, 42, 43, 0.18)', badge: '#9E2A2B' },
  amber: { border: '#C77D1A', bg: 'rgba(199, 125, 26, 0.18)', badge: '#B36B0D' }
};

export const ArtifactLightbox: React.FC<ArtifactLightboxProps> = ({
  artifactId,
  onClose,
  onSelectArtifact,
  onSelectPerson
}) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showPanel, setShowPanel] = useState(true);
  const [showBoxes, setShowBoxes] = useState(true);
  const [activeBoxId, setActiveBoxId] = useState<string | null>(null);
  const [useFullRes, setUseFullRes] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const pinchStartRef = useRef<{ dist: number; scale: number } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  const resetView = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setActiveBoxId(null);
  }, []);

  useEffect(() => {
    resetView();
    setUseFullRes(false);
  }, [artifactId, resetView]);

  const currentIndex = artifactId ? ARTIFACTS.findIndex((a) => a.id === artifactId) : -1;
  const artifact = artifactId ? ARTIFACTS_BY_ID[artifactId] : null;

  const stepArtifact = useCallback(
    (dir: -1 | 1) => {
      if (currentIndex < 0) return;
      const next = (currentIndex + dir + ARTIFACTS.length) % ARTIFACTS.length;
      onSelectArtifact(ARTIFACTS[next].id);
    },
    [currentIndex, onSelectArtifact]
  );

  useEffect(() => {
    if (!artifactId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === '+' || e.key === '=') setScale((s) => Math.min(4, +(s + 0.35).toFixed(2)));
      else if (e.key === '-') setScale((s) => Math.max(0.5, +(s - 0.35).toFixed(2)));
      else if (e.key === '0') resetView();
      else if (e.key === 'ArrowRight') stepArtifact(1);
      else if (e.key === 'ArrowLeft') stepArtifact(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [artifactId, onClose, resetView, stepArtifact]);

  const clampScale = useCallback((s: number) => Math.max(0.5, Math.min(4, +s.toFixed(2))), []);

  const hasImage = !!(artifact && (useFullRes && artifact.fullResPath ? artifact.fullResPath : artifact.imagePath));

  // Native non-passive wheel listener for smooth lightbox zoom without passive console warnings
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !hasImage) return;
    const onNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.16 : 0.86;
      setScale((prev) => clampScale(prev * factor));
    };
    el.addEventListener('wheel', onNativeWheel, { passive: false });
    return () => el.removeEventListener('wheel', onNativeWheel);
  }, [hasImage, clampScale]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setOffset({
      x: dragStartRef.current.ox + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.oy + (e.clientY - dragStartRef.current.y)
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if pointer already released
      }
    }
  };

  // Mobile touch drag + two-finger pinch zoom
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartRef.current = { dist: Math.hypot(dx, dy), scale };
    } else if (e.touches.length === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        ox: offset.x,
        oy: offset.y
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const nextScale = clampScale(pinchStartRef.current.scale * (dist / pinchStartRef.current.dist));
      setScale(nextScale);
    } else if (e.touches.length === 1 && isDragging && scale > 1) {
      setOffset({
        x: dragStartRef.current.ox + (e.touches[0].clientX - dragStartRef.current.x),
        y: dragStartRef.current.oy + (e.touches[0].clientY - dragStartRef.current.y)
      });
    }
  };

  const handleTouchEnd = () => {
    pinchStartRef.current = null;
    setIsDragging(false);
  };

  const focusBoundingBox = (box: BoundingBox) => {
    setActiveBoxId(box.id);
    setShowBoxes(true);
    const wrap = imgWrapRef.current;
    const targetScale = 2.1;
    setScale(targetScale);
    if (wrap) {
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;
      const boxCx = ((box.x + box.w / 2) / 100 - 0.5) * w;
      const boxCy = ((box.y + box.h / 2) / 100 - 0.5) * h;
      setOffset({ x: -boxCx * targetScale, y: -boxCy * targetScale });
    }
  };

  if (!artifact) return null;

  const displayImgSrc = useFullRes && artifact.fullResPath ? artifact.fullResPath : artifact.imagePath;
  const linkedPeople = artifact.personIds.map((id) => PEOPLE_BY_ID[id]).filter(Boolean);

  return (
    <div
      className="no-print fixed inset-0 z-[60] flex flex-col bg-[#161411]/95 text-parchment backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={artifact.title}
    >
      {/* Top Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1D1A16]/95 px-3 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="hidden rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-parchment/80 sm:inline">
            {artifact.catalogCode}
          </span>
          <div className="min-w-0">
            <h2 className="truncate font-serif text-sm font-medium text-parchment sm:text-base">
              {artifact.shortTitle}
            </h2>
            <p className="truncate text-[11px] text-parchment/60">
              {artifact.date} · {artifact.archiveSource}
            </p>
          </div>
        </div>

        {/* Zoom & Utility Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {displayImgSrc && (
            <div className="flex items-center gap-0.5 rounded-full border border-white/15 bg-black/30 p-0.5">
              <button
                type="button"
                onClick={() => setScale((s) => clampScale(s - 0.35))}
                className="rounded-full p-1.5 text-parchment/85 hover:bg-white/10"
                title="Zoom out (-)"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[44px] text-center font-mono text-[11px] text-parchment">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setScale((s) => clampScale(s + 0.35))}
                className="rounded-full p-1.5 text-parchment/85 hover:bg-white/10"
                title="Zoom in (+)"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setScale(2)}
                className="hidden rounded-full px-2 py-1 font-mono text-[10px] text-parchment/80 hover:bg-white/10 sm:inline"
                title="Zoom 200%"
              >
                200%
              </button>
              <button
                type="button"
                onClick={() => setScale(3.5)}
                className="hidden rounded-full px-2 py-1 font-mono text-[10px] text-parchment/80 hover:bg-white/10 md:inline"
                title="Zoom 350%"
              >
                350%
              </button>
              <button
                type="button"
                onClick={resetView}
                className="rounded-full p-1.5 text-parchment/85 hover:bg-white/10"
                title="Reset / Fit to screen (0)"
                aria-label="Reset zoom"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {artifact.boundingBoxes.length > 0 && (
            <button
              type="button"
              onClick={() => setShowBoxes((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                showBoxes
                  ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                  : 'border-white/15 bg-white/5 text-parchment/75 hover:bg-white/10'
              }`}
            >
              {showBoxes ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Callouts</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowPanel((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-parchment hover:bg-white/20"
          >
            {showPanel ? (
              <PanelRightClose className="h-3.5 w-3.5" />
            ) : (
              <PanelRightOpen className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{showPanel ? 'Hide Archivist' : 'Archivist Panel'}</span>
          </button>

          <div className="flex items-center gap-0.5 rounded-full border border-white/15 bg-black/25 p-0.5">
            <button
              type="button"
              onClick={() => stepArtifact(-1)}
              className="rounded-full p-1.5 text-parchment/85 hover:bg-white/10"
              title="Previous artifact (←)"
              aria-label="Previous artifact"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-1 font-mono text-[10px] text-parchment/70">
              {currentIndex + 1}/{ARTIFACTS.length}
            </span>
            <button
              type="button"
              onClick={() => stepArtifact(1)}
              className="rounded-full p-1.5 text-parchment/85 hover:bg-white/10"
              title="Next artifact (→)"
              aria-label="Next artifact"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 bg-white/10 p-1.5 text-parchment hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Workspace: Stage + AI-Archivist Extraction Panel */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Left/Main Zoomable Stage */}
        <div
          ref={stageRef}
          onPointerDown={displayImgSrc ? handlePointerDown : undefined}
          onPointerMove={displayImgSrc ? handlePointerMove : undefined}
          onPointerUp={displayImgSrc ? handlePointerUp : undefined}
          onTouchStart={displayImgSrc ? handleTouchStart : undefined}
          onTouchMove={displayImgSrc ? handleTouchMove : undefined}
          onTouchEnd={displayImgSrc ? handleTouchEnd : undefined}
          onDoubleClick={
            displayImgSrc
              ? () => {
                  if (scale > 1.2) resetView();
                  else setScale(2.2);
                }
              : undefined
          }
          className={`relative flex min-h-[45vh] flex-1 items-center justify-center overflow-hidden bg-[#12100D] select-none ${
            displayImgSrc ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'overflow-y-auto'
          }`}
        >
          {displayImgSrc ? (
            <>
              <div
                ref={imgWrapRef}
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                  transformOrigin: 'center center',
                  transition: isDragging ? 'none' : 'transform 160ms ease-out'
                }}
                className="relative inline-block max-h-[82vh] max-w-[92%]"
              >
                <img
                  src={displayImgSrc}
                  alt={artifact.title}
                  draggable={false}
                  className="block max-h-[82vh] max-w-full rounded-sm object-contain shadow-2xl"
                />

                {/* Highlighted Bounding Box Callouts overlaid in exact image coordinates */}
                {showBoxes &&
                  artifact.boundingBoxes.map((box, idx) => {
                    const col = BOX_COLORS[box.accent ?? 'amber'];
                    const isActive = activeBoxId === box.id;
                    return (
                      <button
                        key={box.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          focusBoundingBox(box);
                        }}
                        style={{
                          left: `${box.x}%`,
                          top: `${box.y}%`,
                          width: `${box.w}%`,
                          height: `${box.h}%`,
                          borderColor: col.border,
                          backgroundColor: isActive ? col.bg : 'rgba(255, 253, 249, 0.08)',
                          boxShadow: isActive
                            ? `0 0 0 2px #FFFDF9, 0 0 18px ${col.border}`
                            : 'none'
                        }}
                        className="group absolute rounded-sm border-2 transition-all hover:bg-amber-400/20"
                        title={`${idx + 1}. ${box.label}: ${box.extractedText}`}
                      >
                        <span
                          style={{ backgroundColor: col.badge }}
                          className="absolute -left-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white shadow"
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Subtle bottom hint pill */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[10px] text-parchment/75 backdrop-blur-sm">
                Scroll or pinch to zoom (up to 400%) · Drag to pan · Double-click to toggle 220%
              </div>
            </>
          ) : (
            /* Correspondence Document Stage (379th BGA Search #1203) */
            <div className="h-full w-full overflow-y-auto px-4 py-8 archival-scroll sm:px-10">
              <div className="mx-auto max-w-2xl rounded-2xl border border-stone bg-parchment-card p-6 text-ink shadow-archival-lg sm:p-10">
                <div className="flex items-center justify-between gap-3 border-b border-stone pb-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-pow">
                      379th Bomb Group Association · Archived Correspondence
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                      Looking4 Search No. 1203 — Lt. Steve P. Souris
                    </h3>
                  </div>
                  <FileText className="h-8 w-8 shrink-0 text-pow/70" />
                </div>

                <div className="mt-6 space-y-5 font-serif text-[15px] leading-relaxed">
                  <div className="rounded-xl border border-souris/25 bg-[#E6ECF5]/45 p-4">
                    <div className="font-mono text-[11px] text-souris">
                      From: Paulette Souris Henry · Sent: Thursday, June 17, 2004 8:13 AM
                    </div>
                    <p className="mt-2 italic text-ink">
                      &ldquo;Please help me with the details of my father&rsquo;s war perils. 2nd Lt. Steve P. Souris (2/16/1917) Gary, IN. He was a bombardier on B17 shot down over Germany in October of &rsquo;43. POW escaped 7 times. Stalag Luft III (center, I believe he said) and Mooseburg and Neurenburg? Thanking you in advance for any information.&rdquo;
                    </p>
                  </div>

                  <div className="rounded-xl border border-stone bg-parchment p-5">
                    <div className="font-mono text-[11px] text-sepia">
                      Reply: Responding4 (Mike, 379th BGA) · June 18, 2004
                    </div>
                    <p className="mt-2">
                      Paulette, Lt Steve P Souris, Bombardier, was in the 379th Bombardment Group and flew <strong>8 missions with the 525th Bomb Squadron from 9/09/43 to 10/09/43</strong>. The following are the crew on their last mission to Anklam, Germany on 10/09/43 in aircraft <strong>42-37728 (FR-G)</strong>:
                    </p>
                    <div className="mt-3 space-y-1 rounded-lg border border-stone/80 bg-parchment-card p-3 font-mono text-[11px] leading-relaxed text-ink">
                      <div>Lash, James K. — 2nd Lt, P, O-737972, Seattle, WA, POW Stalag 1</div>
                      <div>Zepak [Zepek], Eugene M. — 2nd Lt, CP, O-680794, North Irwin, PA, POW Stalag 3</div>
                      <div>Butler, Kerwin O. — 2nd Lt, N, O-669985, Enid, OK, POW Stalag 3</div>
                      <div className="rounded bg-[#F8E6E6] px-1.5 py-0.5 font-semibold text-pow">
                        Souris, Steve P. — 2nd Lt, B, O-738592, Gary, IN, POW Stalag 7A (013) Moosberg
                      </div>
                      <div>Howell, John F. — T/SGT, RO, 33272926, Meadville, PA, POW Stalag 17B</div>
                      <div>Blair, Ralph J. — S/SGT, TT, 37303719, Glenwood, MN, POW</div>
                      <div>Culley, James F. — S/SGT, BT, 33249718, Cresson, PA, POW Stalag 17B</div>
                      <div>Irvin, Benjamin B. — T/SGT, RW, 34036658, Concord, NC, POW Stalag 17B</div>
                      <div>Preston, Lawrence L. — S/SGT, LW, 35516465, Cleveland, OH, POW Stalag 3</div>
                      <div>Reggie, John J. — S/SGT, TG, 13116380, Swoyersville, PA, POW Stalag 17B</div>
                    </div>
                    <p className="mt-3 text-sm">
                      &ldquo;Our records indicate that Lt Steve P Souris flew the following <strong>8 missions with the 525th Bomb Squadron: 29, 30, 31, 32, 33, 34, 35 &amp; 36</strong>.&rdquo;
                    </p>
                  </div>
                </div>

                {artifact.htmlDocPath && (
                  <div className="mt-5 flex justify-end">
                    <a
                      href={artifact.htmlDocPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-parchment px-4 py-1.5 text-xs font-medium text-ink hover:border-pow hover:text-pow"
                    >
                      <span>Open Original Archived HTML File</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: AI-Archivist Extraction Panel */}
        {showPanel && (
          <aside className="flex max-h-[44vh] w-full shrink-0 flex-col border-t border-white/10 bg-parchment-card text-ink lg:max-h-none lg:w-[410px] lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between border-b border-stone bg-parchment px-5 py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-hasara" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  AI-Archivist Extraction
                </span>
              </div>
              <span className="rounded-full border border-stone bg-parchment-card px-2.5 py-0.5 text-[10px] font-medium text-sepia">
                {artifact.badgeText}
              </span>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 archival-scroll">
              <div>
                <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                  {artifact.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-sepia">{artifact.summary}</p>
              </div>

              {/* Interactive Bounding Box Extraction Cards */}
              {artifact.boundingBoxes.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                      Highlighted Extractions ({artifact.boundingBoxes.length})
                    </span>
                    <span className="text-[10px] text-sepia">Click to focus &amp; zoom</span>
                  </div>
                  <div className="space-y-2">
                    {artifact.boundingBoxes.map((box, idx) => {
                      const col = BOX_COLORS[box.accent ?? 'amber'];
                      const isActive = activeBoxId === box.id;
                      return (
                        <button
                          key={box.id}
                          type="button"
                          onClick={() => focusBoundingBox(box)}
                          className={`w-full rounded-xl border p-3 text-left transition-all ${
                            isActive
                              ? 'border-ink bg-parchment-deep shadow-sm'
                              : 'border-stone/90 bg-parchment hover:border-stone-dark'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              style={{ backgroundColor: col.badge }}
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white"
                            >
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-ink">{box.label}</div>
                              <div className="mt-0.5 font-mono text-[11px] leading-snug text-ink/85">
                                {box.extractedText}
                              </div>
                              <div className="mt-1 text-[11px] text-sepia">{box.significance}</div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Verbatim Transcription */}
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                  Verbatim Archival Transcription
                </div>
                <div className="space-y-1.5 rounded-xl border border-stone bg-parchment p-3.5 font-serif text-[13px] leading-relaxed text-ink">
                  {artifact.transcription.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Historical Significance */}
              <div className="rounded-xl border border-hasara/25 bg-[#E7F0F2]/55 p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-hasara">
                  Genealogical Significance
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink">{artifact.significance}</p>
              </div>

              {/* Linked People */}
              {linkedPeople.length > 0 && (
                <div>
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
                    People Named in Record
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {linkedPeople.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectPerson(p.id);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-parchment px-2.5 py-1 text-xs font-medium text-ink hover:border-hasara hover:text-hasara"
                      >
                        <User className="h-3 w-3" />
                        <span>{p.shortName}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary Source Links & Full-Res Option */}
              <div className="space-y-2 border-t border-stone pt-4">
                {artifact.fullResPath && (
                  <button
                    type="button"
                    onClick={() => setUseFullRes((v) => !v)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone bg-parchment px-3 py-2 text-xs font-medium text-ink hover:border-ink"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>
                      {useFullRes
                        ? 'Viewing Full 5.4 MB NARA Scan (Switch to Web Copy)'
                        : 'Load Original Full-Res NARA Scan (5.4 MB)'}
                    </span>
                  </button>
                )}

                {displayImgSrc && (
                  <a
                    href={artifact.fullResPath ?? displayImgSrc}
                    download
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone bg-parchment-card px-3 py-2 text-xs font-medium text-ink hover:bg-parchment-deep"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Archival Scan</span>
                  </a>
                )}

                {artifact.sources.map((src) =>
                  src.url ? (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-hasara/30 bg-[#E7F0F2]/50 px-3.5 py-2.5 text-xs font-medium text-hasara transition-colors hover:bg-hasara hover:text-parchment"
                    >
                      <span className="truncate">{src.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : null
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
