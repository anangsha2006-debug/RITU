import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HardwarePage } from './components/HardwarePage';
import { HomePage } from './components/HomePage';
import { MottoBanner } from './components/MottoBanner';
import { Navbar } from './components/Navbar';
import { AppView, EditionValue, STRAP_OPTIONS } from './data/rituData';
import { LanguageProvider } from './i18n/LanguageContext';

const HOME_HASHES = new Set(['home', 'top', 'features', 'compare', 'stages', 'wellness', 'early-access']);
const HARDWARE_HASHES = new Set(['hardware', 'explosion-stage', 'straps', 'stealth-privacy']);

function resolveViewFromHash(): AppView {
  if (typeof window === 'undefined') {
    return 'home';
  }
  const hash = window.location.hash.replace('#', '');
  if (HARDWARE_HASHES.has(hash)) {
    return 'hardware';
  }
  return 'home';
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(resolveViewFromHash);
  const [selectedEdition, setSelectedEdition] = useState<EditionValue>('RITU Pro (₹2,999)');
  const [selectedStrapId, setSelectedStrapId] = useState<string>(STRAP_OPTIONS[0].id);

  const handleNavigate = useCallback((view: AppView, sectionId?: string) => {
    setCurrentView(view);
    if (view === 'hardware') {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#hardware');
    } else {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#top');
    }

    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (HARDWARE_HASHES.has(hash)) {
        setCurrentView('hardware');
      } else if (!hash || HOME_HASHES.has(hash)) {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <LanguageProvider>
      <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
        <MottoBanner />

        <div className="ritu-page-reveal flex-1 flex flex-col">
          <Navbar currentView={currentView} onNavigate={handleNavigate} />

          {currentView === 'home' ? (
            <HomePage
              selectedEdition={selectedEdition}
              onSelectEdition={setSelectedEdition}
              selectedStrapId={selectedStrapId}
              onSelectStrap={setSelectedStrapId}
              onNavigate={handleNavigate}
            />
          ) : (
            <HardwarePage
              selectedStrapId={selectedStrapId}
              onSelectStrap={setSelectedStrapId}
              onNavigate={handleNavigate}
            />
          )}

          <Footer onNavigate={handleNavigate} />
        </div>
      </div>
    </LanguageProvider>
  );
}
