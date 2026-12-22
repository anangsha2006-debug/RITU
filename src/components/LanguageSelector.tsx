import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../i18n/types';

interface LanguageSelectorProps {
  compact?: boolean;
  align?: 'left' | 'right';
  direction?: 'down' | 'up';
}

export function LanguageSelector({
  compact = false,
  align = 'right',
  direction = 'down',
}: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeMeta = SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.selectLanguage}: ${activeMeta.englishName}`}
        className={`inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
          compact ? 'px-3 py-1.5 text-[13px] font-semibold' : 'px-4 py-2 text-[13px] font-semibold'
        }`}
      >
        <Globe className="w-4 h-4 shrink-0 text-light-secondary" aria-hidden="true" />
        <span>{activeMeta.nativeName}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 text-light-on-surface-variant transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.selectLanguage}
          className={`absolute z-50 w-56 rounded-[18px] bg-light-surface-container-lowest border border-light-outline-variant shadow-[0_12px_32px_rgba(89,0,27,0.14)] p-1.5 max-h-80 overflow-y-auto ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
        >
          {SUPPORTED_LANGUAGES.map((item) => {
            const isSelected = item.code === language;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setLanguage(item.code);
                  setOpen(false);
                }}
                className={`w-full rounded-[12px] px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors duration-150 ${
                  isSelected
                    ? 'bg-light-surface-container text-light-primary font-semibold'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <div className="flex flex-col leading-tight">
                  <span className="text-[14px]">{item.nativeName}</span>
                  <span className="text-[11px] text-light-on-surface-variant">{item.englishName}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
