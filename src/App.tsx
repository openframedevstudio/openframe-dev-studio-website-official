import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { AppsView } from './components/AppsView';
import { ContactModal } from './components/ContactModal';
import { CredentialsView } from './components/CredentialsView';
import { Footer } from './components/Footer';
import { HubView } from './components/HubView';
import { LegalView } from './components/LegalView';
import { TopNav } from './components/TopNav';
import { TrustSecurityView } from './components/TrustSecurityView';
import { LegalTab, ViewId } from './data/studioData';

function parseHashRoute(): { view: ViewId; legalTab: LegalTab } {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'about') return { view: 'about', legalTab: 'privacy' };
  if (hash === 'apps') return { view: 'apps', legalTab: 'privacy' };
  if (hash === 'credentials') return { view: 'credentials', legalTab: 'privacy' };
  if (hash === 'trust' || hash === 'security') return { view: 'trust', legalTab: 'privacy' };
  if (hash === 'terms') return { view: 'legal', legalTab: 'terms' };
  if (hash === 'privacy' || hash === 'legal') return { view: 'legal', legalTab: 'privacy' };
  return { view: 'hub', legalTab: 'privacy' };
}

export default function App() {
  const initial = parseHashRoute();
  const [activeView, setActiveView] = useState<ViewId>(initial.view);
  const [legalTab, setLegalTab] = useState<LegalTab>(initial.legalTab);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setActiveView(next.view);
      setLegalTab(next.legalTab);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: ViewId, nextLegalTab?: LegalTab) => {
    setActiveView(view);
    if (nextLegalTab) {
      setLegalTab(nextLegalTab);
    }

    if (view === 'legal') {
      const targetTab = nextLegalTab ?? legalTab;
      window.history.replaceState(null, '', `#${targetTab}`);
    } else {
      window.history.replaceState(null, '', `#${view}`);
    }
  };

  const handleLegalTabChange = (tab: LegalTab) => {
    setLegalTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F4F4F5]">
      <TopNav
        activeView={activeView}
        onNavigate={(view) => handleNavigate(view)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {activeView === 'hub' && (
          <HubView onNavigate={(view) => handleNavigate(view)} />
        )}
        {activeView === 'about' && <AboutView />}
        {activeView === 'apps' && <AppsView />}
        {activeView === 'credentials' && <CredentialsView />}
        {activeView === 'trust' && <TrustSecurityView />}
        {activeView === 'legal' && (
          <LegalView activeTab={legalTab} onChangeTab={handleLegalTabChange} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
