import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface LotusMarkProps {
  className?: string;
}

export function LotusMark({ className = 'w-8 h-8 text-light-primary shrink-0' }: LotusMarkProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 7C17 12.5 16 18 20 25C24 18 23 12.5 20 7Z" fill="currentColor" />
      <path d="M20 25C14.5 21.5 10.5 17.5 9.5 11.5C14 13 17.5 17.5 20 25Z" fill="#C48463" />
      <path d="M20 25C25.5 21.5 29.5 17.5 30.5 11.5C26 13 22.5 17.5 20 25Z" fill="#C48463" />
      <path d="M20 26C12.5 25.5 7.5 23 5 18C9.5 18.5 15 21 20 26Z" fill="currentColor" opacity="0.8" />
      <path d="M20 26C27.5 25.5 32.5 23 35 18C30.5 18.5 25 21 20 26Z" fill="currentColor" opacity="0.8" />
      <path d="M12 29.5H28" stroke="#C48463" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-light-surface-container-low via-light-surface to-light-surface-container text-light-primary ${className}`}
      >
        <Flower2 className="w-10 h-10 text-rose-gold" aria-hidden="true" />
        <span className="font-headline text-lg text-light-primary">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
