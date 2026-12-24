import React from 'react';
import {
  BookOpen,
  Clock,
  FileText,
  GitFork,
  MapPin,
  Search
} from 'lucide-react';
import { ViewId } from '../types/genealogy';

interface TopNavProps {
  activeView: ViewId;
  onChangeView: (view: ViewId) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: Array<{ id: ViewId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'tree', label: 'Tree', icon: GitFork },
  { id: 'artifacts', label: 'Artifacts', icon: FileText },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'places', label: 'Places', icon: MapPin },
  { id: 'summary', label: 'Summary', icon: BookOpen }
];

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onChangeView,
  onOpenSearch
}) => {
  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-stone/90 bg-parchment/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-3">
        {/* Left: Archival Wordmark */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangeView('tree')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone bg-parchment-card shadow-sm transition-colors group-hover:border-hasara/50">
              <span className="font-display text-base font-semibold italic tracking-tight text-hasara">
                H<span className="text-lukacs">&amp;</span>S
              </span>
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold italic leading-tight tracking-tight text-ink sm:text-2xl">
                Hasara &amp; Souris Family Archive
              </h1>
              <p className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-sepia sm:block">
                Larry Hasara &amp; Celeste Souris · Est. 1880–2010
              </p>
            </div>
          </button>

          {/* Mobile Search trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 rounded-full border border-stone bg-parchment-card px-3 py-1.5 text-xs font-medium text-sepia shadow-sm transition-colors hover:border-stone-dark hover:text-ink lg:hidden"
            aria-label="Search archive"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </button>
        </div>

        {/* Center: 5 Crisp Pill/Tab Views — fits all 5 cleanly on mobile with zero scrollbar clipping */}
        <nav
          aria-label="Primary archive views"
          className="grid grid-cols-5 items-center gap-0.5 rounded-full border border-stone/90 bg-parchment-card p-1 shadow-pill sm:flex sm:gap-1"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeView(id)}
                className={`flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-full px-1.5 py-1.5 text-[10px] font-medium transition-all sm:flex-row sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[13px] ${
                  isActive
                    ? 'bg-ink text-parchment shadow-sm'
                    : 'text-sepia hover:bg-parchment-deep hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Desktop Search Pill (Cmd+K) */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden items-center gap-2 rounded-full border border-stone bg-parchment-card px-3.5 py-1.5 text-xs font-medium text-sepia shadow-pill transition-all hover:border-stone-dark hover:text-ink lg:flex"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search</span>
          <kbd className="rounded border border-stone bg-parchment-deep px-1.5 py-0.5 font-mono text-[10px] text-sepia">
            Ctrl K
          </kbd>
        </button>
      </div>
    </header>
  );
};
