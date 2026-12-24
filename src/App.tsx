import React, { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { SearchModal } from './components/SearchModal';
import { PersonDrawer } from './components/PersonDrawer';
import { ArtifactLightbox } from './components/ArtifactLightbox';
import { TreeView } from './views/TreeView';
import { ArtifactsView } from './views/ArtifactsView';
import { TimelineView } from './views/TimelineView';
import { PlacesView } from './views/PlacesView';
import { SummaryView } from './views/SummaryView';
import { ViewId } from './types/genealogy';

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewId>('tree');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [lightboxArtifactId, setLightboxArtifactId] = useState<string | null>(null);
  const [focusedPlaceId, setFocusedPlaceId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Global Cmd/Ctrl+K archival search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleChangeView = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlace = (placeId: string) => {
    setFocusedPlaceId(placeId);
    setActiveView('places');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="archival-paper flex min-h-screen flex-col">
      <TopNav
        activeView={activeView}
        onChangeView={handleChangeView}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main Content — ALWAYS natively scrollable, never trapped in 100vh overflow-hidden */}
      <main className="flex-1">
        {activeView === 'tree' && (
          <TreeView
            selectedPersonId={selectedPersonId}
            onSelectPerson={(id) => setSelectedPersonId(id)}
          />
        )}

        {activeView === 'artifacts' && (
          <ArtifactsView onOpenArtifact={(id) => setLightboxArtifactId(id)} />
        )}

        {activeView === 'timeline' && (
          <TimelineView
            onSelectPerson={(id) => setSelectedPersonId(id)}
            onOpenArtifact={(id) => setLightboxArtifactId(id)}
            onOpenPlace={handleOpenPlace}
          />
        )}

        {activeView === 'places' && (
          <PlacesView
            initialPlaceId={focusedPlaceId}
            onSelectPerson={(id) => setSelectedPersonId(id)}
            onOpenArtifact={(id) => setLightboxArtifactId(id)}
          />
        )}

        {activeView === 'summary' && (
          <SummaryView
            onOpenArtifact={(id) => setLightboxArtifactId(id)}
            onSelectPerson={(id) => setSelectedPersonId(id)}
          />
        )}
      </main>

      {/* Subtle Heirloom Colophon Footer */}
      <footer className="no-print border-t border-stone/80 bg-parchment-deep/60 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-sepia sm:flex-row sm:px-6 sm:text-left">
          <div className="font-serif italic text-ink">
            Hasara &amp; Souris Family Archive · Root Couple: Lawrence &ldquo;Larry&rdquo; Hasara &amp; Celeste Souris
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Primary Sources: FamilySearch · NARA · 379th BGA · Internet Archive · BoxRec
          </div>
        </div>
      </footer>

      {/* Shared Overlays */}
      <PersonDrawer
        personId={selectedPersonId}
        onClose={() => setSelectedPersonId(null)}
        onSelectPerson={(id) => setSelectedPersonId(id)}
        onOpenArtifact={(id) => setLightboxArtifactId(id)}
        onOpenPlace={handleOpenPlace}
      />

      <ArtifactLightbox
        artifactId={lightboxArtifactId}
        onClose={() => setLightboxArtifactId(null)}
        onSelectArtifact={(id) => setLightboxArtifactId(id)}
        onSelectPerson={(id) => setSelectedPersonId(id)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPerson={(id) => setSelectedPersonId(id)}
        onSelectArtifact={(id) => setLightboxArtifactId(id)}
        onSelectPlace={handleOpenPlace}
        onJumpTimeline={() => handleChangeView('timeline')}
      />
    </div>
  );
};

export default App;
