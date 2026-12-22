import { forwardRef, MouseEvent, ReactNode } from 'react';

interface HoverSectionProps {
  id?: string;
  className?: string;
  variant?: 'light' | 'dark';
  children: ReactNode;
}

export const HoverSection = forwardRef<HTMLElement, HoverSectionProps>(
  function HoverSection({ id, className = '', variant = 'light', children }, ref) {
    const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      event.currentTarget.style.setProperty('--mx', `${x}px`);
      event.currentTarget.style.setProperty('--my', `${y}px`);
    };

    const spotlightClass =
      variant === 'dark' ? 'ritu-section-dark-spotlight' : 'ritu-section-spotlight';

    return (
      <section
        ref={ref}
        id={id}
        onMouseMove={handleMouseMove}
        className={`group/section ${spotlightClass} ${className}`}
      >
        <div className="relative z-[1]">{children}</div>
      </section>
    );
  }
);
