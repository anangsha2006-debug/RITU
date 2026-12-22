import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../data/rituData';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { LotusMark } from './LotusMark';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Navbar({ currentView, onNavigate }: NavbarProps) {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
          aria-label="RITU Home"
        >
          <LotusMark className="w-8 h-8 text-light-primary shrink-0" />
          <span className="font-headline text-[24px] leading-none font-semibold text-light-primary tracking-wide">
            RITU
          </span>
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'features')}
            className="text-[14px] font-semibold text-light-on-surface-variant whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-light-primary border-b-2 border-transparent pb-0.5"
          >
            {t.nav.whyRitu}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'compare')}
            className="text-[14px] font-semibold text-light-on-surface-variant whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-light-primary border-b-2 border-transparent pb-0.5"
          >
            {t.nav.liteAndPro}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('hardware', 'explosion-stage')}
            aria-current={currentView === 'hardware' ? 'page' : undefined}
            className={`text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b-2 pb-0.5 ${
              currentView === 'hardware'
                ? 'text-light-primary border-light-primary'
                : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
            }`}
          >
            {t.nav.hardware}
          </button>
          <button
            type="button"
            onClick={() =>
              currentView === 'hardware'
                ? handleLinkClick('hardware', 'stealth-privacy')
                : handleLinkClick('home', 'wellness')
            }
            className="text-[14px] font-semibold text-light-on-surface-variant whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-light-primary border-b-2 border-transparent pb-0.5"
          >
            {currentView === 'hardware' ? t.nav.privacy : t.nav.wellness}
          </button>
        </nav>

        {/* Zone 3: Language switcher + Primary CTA + mobile toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <LanguageSelector compact align="right" direction="down" />

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'early-access')}
            className="ritu-btn-sheen hidden sm:inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {t.nav.joinEarlyAccess}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-primary hover:bg-light-surface-container cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-5 py-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'features')}
            className="text-left py-2.5 text-[15px] font-semibold text-light-on-surface-variant hover:text-light-primary"
          >
            {t.nav.whyRitu}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'compare')}
            className="text-left py-2.5 text-[15px] font-semibold text-light-on-surface-variant hover:text-light-primary"
          >
            {t.nav.liteAndPro}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('hardware', 'explosion-stage')}
            className={`text-left py-2.5 text-[15px] font-semibold ${
              currentView === 'hardware' ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            {t.nav.hardwareExplosion}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'wellness')}
            className="text-left py-2.5 text-[15px] font-semibold text-light-on-surface-variant hover:text-light-primary"
          >
            {t.nav.indianWellness}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'early-access')}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-3 text-[14px] font-semibold"
          >
            {t.nav.joinEarlyAccess}
          </button>
        </div>
      )}
    </header>
  );
}
