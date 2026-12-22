import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  BellRing,
  Cpu,
  EyeOff,
  Lock,
  Moon,
  Pause,
  Play,
  Radio,
  Shield,
  ShieldCheck,
  Watch,
} from 'lucide-react';
import {
  AppView,
  HARDWARE_LAYERS,
  RITU_IMAGES,
  STRAP_OPTIONS,
} from '../data/rituData';
import { useLanguage } from '../i18n/LanguageContext';
import { HardwareLayersSvg } from './HardwareLayersSvg';
import { HoverSection } from './HoverSection';
import { ResilientImage } from './LotusMark';

interface HardwarePageProps {
  selectedStrapId: string;
  onSelectStrap: (strapId: string) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

function renderLayerIcon(icon: string, className = 'w-5 h-5') {
  switch (icon) {
    case 'watch':
      return <Watch className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'radio':
      return <Radio className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'eye-off':
      return <EyeOff className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    default:
      return <Watch className={className} aria-hidden="true" />;
  }
}

export function HardwarePage({ selectedStrapId, onSelectStrap, onNavigate }: HardwarePageProps) {
  const { t } = useLanguage();
  const [explosionProgress, setExplosionProgress] = useState(75);
  const [autoPlaying, setAutoPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const [showBlueprint, setShowBlueprint] = useState(false);
  const [isStealthMode, setIsStealthMode] = useState(true);
  const [spreadScale, setSpreadScale] = useState(1);

  const directionRef = useRef(1);
  const stageRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const activeLayerText = t.hardware.layers[activeLayerIndex];
  const selectedStrap = STRAP_OPTIONS.find((s) => s.id === selectedStrapId) ?? STRAP_OPTIONS[0];
  const selectedStrapCopy = t.straps[selectedStrap.id as keyof typeof t.straps];

  useEffect(() => {
    const updateScale = () => {
      const width = viewportRef.current?.clientWidth ?? window.innerWidth;
      if (width < 460) {
        setSpreadScale(0.45);
      } else if (width < 680) {
        setSpreadScale(0.72);
      } else {
        setSpreadScale(1);
      }
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (!autoPlaying) return;
    let rafId = 0;

    const tick = () => {
      setExplosionProgress((prev) => {
        let next = prev + directionRef.current * 0.35;
        if (next >= 100) {
          next = 100;
          directionRef.current = -1;
        } else if (next <= 12) {
          next = 12;
          directionRef.current = 1;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoPlaying]);

  useEffect(() => {
    const handleScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const total = stage.offsetHeight - window.innerHeight;
      if (total > 120 && rect.top <= 120 && rect.bottom >= window.innerHeight * 0.5) {
        setAutoPlaying(false);
        const scrolled = Math.max(0, Math.min(1, (120 - rect.top) / total));
        setExplosionProgress(Math.round(scrolled * 100));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFocusLayer = (index: number) => {
    setActiveLayerIndex(index);
    if (explosionProgress < 45) {
      setAutoPlaying(false);
      setExplosionProgress(85);
    }
  };

  const handleSliderInput = (value: number) => {
    setAutoPlaying(false);
    setExplosionProgress(value);
  };

  const handleSelectPreset = (value: number) => {
    setAutoPlaying(false);
    setExplosionProgress(value);
  };

  const handleSelectStrap = (strapId: string) => {
    onSelectStrap(strapId);
    setShowBlueprint(false);
    handleFocusLayer(4);
  };

  const displayProgress = Math.round(explosionProgress);
  const privacyIcons = ['eye-off', 'lock', 'shield-check'];

  return (
    <main className="flex-1">
      {/* Intro Header */}
      <HoverSection className="pt-10 sm:pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-light-secondary hover:text-light-primary w-fit cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.hardware.backToOverview}</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
                {t.hardware.introKicker}
              </span>
              <h1 className="font-display text-[32px] leading-[40px] sm:text-[42px] sm:leading-[52px] font-semibold text-light-primary text-balance">
                {t.hardware.introTitle}
              </h1>
              <p className="text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant text-pretty">
                {t.hardware.introBody}
              </p>
            </div>

            {/* Interactive Scrubber & Auto-Play Controls */}
            <div className="ritu-card-hover rounded-[24px] bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-3 w-full lg:w-[320px] shrink-0">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[13px] font-semibold text-light-primary">{t.hardware.progressLabel}</span>
                <span className="font-mono text-[14px] font-medium text-light-secondary tabular-nums">
                  {displayProgress}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAutoPlaying((prev) => !prev)}
                  className="ritu-btn-sheen inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary cursor-pointer hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                  aria-label={autoPlaying ? 'Pause animation' : 'Play animation'}
                >
                  {autoPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                  )}
                </button>
                <label htmlFor="explosion-slider" className="sr-only">
                  {t.hardware.progressLabel}
                </label>
                <input
                  id="explosion-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={displayProgress}
                  onChange={(e) => handleSliderInput(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between text-[12px] font-semibold text-light-on-surface-variant">
                <button
                  type="button"
                  onClick={() => handleSelectPreset(0)}
                  className="hover:text-light-primary cursor-pointer transition-colors"
                >
                  {t.hardware.assembled}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPreset(100)}
                  className="hover:text-light-primary cursor-pointer transition-colors"
                >
                  {t.hardware.fullExplode}
                </button>
              </div>
            </div>
          </div>
        </div>
      </HoverSection>

      {/* Scroll-Driven + Interactive Exploded Stage */}
      <HoverSection
        id="explosion-stage"
        ref={stageRef}
        className="py-10 bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Sticky Interactive 5-Layer Exploded Canvas */}
          <div className="lg:col-span-8 lg:sticky lg:top-24">
            <div className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-8 flex flex-col gap-6 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] font-semibold text-light-primary tracking-wide">
                  {t.hardware.cutawayTitle}
                </span>
                <span className="text-[13px] text-light-on-surface-variant">
                  {t.hardware.cutawayHint} · {selectedStrapCopy.label}
                </span>
              </div>

              <div
                ref={viewportRef}
                className="relative w-full min-h-[420px] sm:min-h-[460px] rounded-[20px] bg-light-surface flex items-center justify-center overflow-hidden border border-light-outline-variant"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-light-surface-container-low via-light-surface to-light-surface-container opacity-80 pointer-events-none"
                />

                <HardwareLayersSvg
                  explosionProgress={explosionProgress}
                  activeLayerIndex={activeLayerIndex}
                  onFocusLayer={handleFocusLayer}
                  bandColor={selectedStrap.bandColor}
                  motifColor={selectedStrap.motifColor}
                  spreadScale={spreadScale}
                />

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <div className="rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant px-4 py-1.5 flex flex-wrap items-center gap-2 text-[12px] sm:text-[13px]">
                    <span className="font-semibold text-light-primary tabular-nums">{activeLayerText.badge}</span>
                    <span aria-hidden="true" className="text-light-outline">
                      ·
                    </span>
                    <span className="text-light-on-surface-variant">{activeLayerText.captionTitle}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.hardware.cutawayTitle}>
                {t.hardware.layers.map((layer, index) => {
                  const isActive = index === activeLayerIndex;
                  return (
                    <button
                      key={layer.shortLabel}
                      type="button"
                      onClick={() => handleFocusLayer(index)}
                      aria-pressed={isActive}
                      className={`rounded-full px-4 py-2 text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {layer.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Scrollable Hardware Story Chapters */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {HARDWARE_LAYERS.map((hwLayer, index) => {
              const isActive = index === activeLayerIndex;
              const copy = t.hardware.layers[index];
              return (
                <button
                  key={hwLayer.index}
                  type="button"
                  onClick={() => handleFocusLayer(index)}
                  aria-pressed={isActive}
                  className={`ritu-card-hover text-left rounded-[20px] bg-light-surface-container-lowest p-6 flex flex-col gap-2.5 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="ritu-icon-tint text-light-primary">{renderLayerIcon(hwLayer.icon, 'w-5 h-5')}</span>
                    <span className="text-[12px] font-semibold text-light-secondary tabular-nums">
                      {copy.chapterLabel}
                    </span>
                  </div>
                  <h2 className="text-[19px] font-semibold text-light-primary">{copy.title}</h2>
                  <p className="text-[14px] leading-[22px] text-light-on-surface-variant">{copy.description}</p>
                  <span className="pt-1 text-[12px] font-medium text-light-secondary">{copy.specDetail}</span>
                </button>
              );
            })}
          </div>
        </div>
      </HoverSection>

      {/* Interchangeable Straps & Live Colour Preview */}
      <HoverSection id="straps" className="py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
              {t.hardware.strapsKicker}
            </span>
            <h2 className="font-headline text-[30px] leading-[40px] sm:text-[36px] sm:leading-[46px] font-semibold text-light-primary text-balance">
              {t.hardware.strapsTitle}
            </h2>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {t.hardware.strapsBody}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {STRAP_OPTIONS.map((strap) => {
                const isSelected = strap.id === selectedStrapId;
                const copy = t.straps[strap.id as keyof typeof t.straps];
                return (
                  <button
                    key={strap.id}
                    type="button"
                    onClick={() => handleSelectStrap(strap.id)}
                    aria-pressed={isSelected}
                    className={`ritu-card-hover rounded-[18px] bg-light-surface-container-lowest p-4 text-left flex flex-col gap-1.5 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full inline-block border border-light-outline-variant ${strap.swatchClass}`}
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-semibold text-light-primary">{copy.label}</span>
                    <span className="text-[12px] text-light-on-surface-variant">{copy.finish}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="ritu-card-hover rounded-[24px] bg-light-surface-container-low border border-light-outline-variant p-4 sm:p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-[13px] font-semibold text-light-primary">
                  {showBlueprint
                    ? t.hardware.blueprintTitle
                    : `${selectedStrapCopy.label} · ${selectedStrapCopy.finish}`}
                </span>
                <div
                  role="tablist"
                  aria-label={t.hardware.blueprintTitle}
                  className="inline-flex rounded-full bg-light-surface-container p-1 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!showBlueprint}
                    onClick={() => setShowBlueprint(false)}
                    className={`rounded-full px-3 py-1 text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      !showBlueprint
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {t.hardware.colourPreviewTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={showBlueprint}
                    onClick={() => setShowBlueprint(true)}
                    className={`rounded-full px-3 py-1 text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      showBlueprint
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {t.hardware.blueprintTab}
                  </button>
                </div>
              </div>

              <div className="ritu-media-hover relative rounded-[18px] bg-light-surface aspect-[4/3]">
                {STRAP_OPTIONS.map((strap) => {
                  const isActive = !showBlueprint && strap.id === selectedStrapId;
                  return (
                    <ResilientImage
                      key={strap.id}
                      src={strap.image}
                      alt={strap.imageAlt}
                      fallbackLabel={`RITU Pro · ${strap.label}`}
                      className={`ritu-media-img absolute inset-0 w-full h-full object-cover rounded-[18px] transition-opacity duration-300 ease-out ${
                        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  );
                })}
                <ResilientImage
                  src={RITU_IMAGES.hardwareExplosion}
                  alt="RITU complete hardware explosion blueprint with interchangeable straps"
                  fallbackLabel={t.hardware.blueprintTitle}
                  className={`ritu-media-img absolute inset-0 w-full h-full object-cover rounded-[18px] transition-opacity duration-300 ease-out ${
                    showBlueprint ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              </div>

              <div className="px-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-light-primary">
                  RITU Pro · {selectedStrapCopy.label}
                </span>
                <span className="font-mono text-[13px] text-light-on-surface-variant tabular-nums">
                  ₹2,999
                </span>
              </div>
            </div>
          </div>
        </div>
      </HoverSection>

      {/* Stealth Mode & Privacy Feature Deep-Dive */}
      <HoverSection
        id="stealth-privacy"
        className="py-16 bg-light-surface-container-low border-t border-light-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
                {t.hardware.privacyKicker}
              </span>
              <h2 className="font-headline text-[30px] leading-[40px] sm:text-[36px] sm:leading-[46px] font-semibold text-light-primary text-balance">
                {t.hardware.privacyTitle}
              </h2>
              <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                {t.hardware.privacyBody}
              </p>
            </div>

            <div className="ritu-card-hover rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[15px] font-semibold text-light-primary">{t.hardware.wristPreviewTitle}</span>
                <div
                  role="tablist"
                  aria-label={t.hardware.wristPreviewTitle}
                  className="inline-flex rounded-full bg-light-surface-container p-1 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isStealthMode}
                    onClick={() => setIsStealthMode(true)}
                    className={`rounded-full px-4 py-1.5 text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      isStealthMode
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {t.hardware.stealthOn}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isStealthMode}
                    onClick={() => setIsStealthMode(false)}
                    className={`rounded-full px-4 py-1.5 text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      !isStealthMode
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {t.hardware.ordinaryBand}
                  </button>
                </div>
              </div>

              <div
                className={`rounded-[20px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-200 ${
                  isStealthMode
                    ? 'bg-light-inverse-surface text-light-inverse-on-surface'
                    : 'bg-light-error-container text-light-on-error-container border border-light-error/30'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                      isStealthMode ? 'bg-light-primary-container text-light-inverse-on-surface' : 'bg-light-error text-white'
                    }`}
                  >
                    {isStealthMode ? (
                      <Moon className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <BellRing className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[16px] font-semibold">
                      {isStealthMode ? t.hardware.stealthTitle : t.hardware.ordinaryTitle}
                    </span>
                    <span className="text-[13px] opacity-90">
                      {isStealthMode ? t.hardware.stealthDesc : t.hardware.ordinaryDesc}
                    </span>
                  </div>
                </div>
                <span className="text-[12px] font-semibold tracking-wide shrink-0">
                  {isStealthMode ? t.hardware.stealthBadge : t.hardware.ordinaryBadge}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            {t.hardware.privacyPillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="ritu-card-hover rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant p-6 flex items-start gap-4"
              >
                <div className="ritu-icon-bloom w-10 h-10 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                  {renderLayerIcon(privacyIcons[idx] ?? 'shield-check', 'w-5 h-5')}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[16px] font-semibold text-light-primary">{pillar.title}</h3>
                  <p className="text-[14px] leading-[22px] text-light-on-surface-variant">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </HoverSection>
    </main>
  );
}
