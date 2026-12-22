import { AppView } from '../data/rituData';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-headline text-[20px] font-semibold text-light-primary cursor-pointer hover:text-light-primary-container"
          >
            RITU
          </button>
          <span className="text-[13px] text-light-on-surface-variant">
            {t.footer.tagline}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate('hardware', 'explosion-stage')}
            className="hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.footer.hardwareCutaway}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('home', 'compare')}
            className="hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.footer.liteAndPro}
          </button>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-light-secondary whitespace-nowrap">
            {t.footer.madeForIndia}
          </span>
          <LanguageSelector compact align="right" direction="up" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-6 pt-5 border-t border-light-outline-variant/60 text-center">
        <p className="text-[13px] font-medium text-light-on-surface-variant">
          {t.footer.madeWithLove}
        </p>
      </div>
    </footer>
  );
}
