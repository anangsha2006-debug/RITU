import { MouseEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LotusMark } from './LotusMark';

export function MottoBanner() {
  const { t } = useLanguage();
  const motto = t.footer.tagline.replace(/^—\s*/, '').trim();

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      role="banner"
      onMouseMove={handleMouseMove}
      className="ritu-motto-banner ritu-section-dark-spotlight relative w-full bg-gradient-to-b from-[#3A0012] via-light-primary to-[#430016] border-b border-rose-gold/50 text-light-on-primary"
    >
      {/* Subtle atmospheric glow behind the lotus and title */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_42%,rgba(254,182,146,0.14)_0%,rgba(212,91,122,0.08)_45%,transparent_78%)]"
        aria-hidden="true"
      />

      {/* Subtle champagne light sweep on initial reveal */}
      <div
        className="ritu-banner-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-light-secondary-container/20 to-transparent"
        aria-hidden="true"
      />

      {/* Delicate top hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-[1] max-w-5xl mx-auto px-6 sm:px-10 py-14 sm:py-20 lg:py-24 flex flex-col items-center justify-center text-center">
        <div className="ritu-title-lotus mb-5 sm:mb-6">
          <LotusMark className="w-11 h-11 sm:w-14 sm:h-14 text-light-secondary-container" />
        </div>

        <p className="ritu-motto-brand font-display font-normal text-5xl sm:text-7xl lg:text-[88px] leading-[1.02] tracking-[0.2em] text-light-secondary-container pl-[0.2em]">
          RITU:
        </p>

        <div
          className="ritu-title-rule my-5 sm:my-7 h-px w-36 sm:w-56 bg-gradient-to-r from-transparent via-light-secondary-container/80 to-transparent"
          aria-hidden="true"
        />

        <p className="ritu-motto-text max-w-3xl font-headline italic font-normal text-xl sm:text-3xl lg:text-[36px] leading-[1.35] tracking-[0.01em] text-light-on-primary/95">
          {motto}
        </p>
      </div>
    </div>
  );
}
