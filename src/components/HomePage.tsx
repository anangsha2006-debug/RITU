import { FormEvent, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Calendar,
  CheckCircle2,
  Clock,
  EyeOff,
  Flower2,
  Globe,
  Heart,
  Leaf,
  Mic,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  AppView,
  EditionValue,
  LifeStage,
  RITU_EDITIONS,
  RITU_IMAGES,
  STRAP_OPTIONS,
} from '../data/rituData';
import { useLanguage } from '../i18n/LanguageContext';
import { HoverSection } from './HoverSection';
import { ResilientImage } from './LotusMark';

interface HomePageProps {
  selectedEdition: EditionValue;
  onSelectEdition: (edition: EditionValue) => void;
  selectedStrapId: string;
  onSelectStrap: (strapId: string) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

interface WaitlistRecord {
  contact: string;
  edition: EditionValue;
  strapId?: string;
  savedAt: string;
}

const STORAGE_KEY = 'ritu_waitlist_entry';

function renderFeatureIcon(icon: string, sizeClass = 'w-5 h-5') {
  switch (icon) {
    case 'eye-off':
      return <EyeOff className={sizeClass} aria-hidden="true" />;
    case 'mic':
      return <Mic className={sizeClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={sizeClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={sizeClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={sizeClass} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={sizeClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={sizeClass} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={sizeClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={sizeClass} aria-hidden="true" />;
    default:
      return <Flower2 className={sizeClass} aria-hidden="true" />;
  }
}

export function HomePage({
  selectedEdition,
  onSelectEdition,
  selectedStrapId,
  onSelectStrap,
  onNavigate,
}: HomePageProps) {
  const { t } = useLanguage();
  const [activeStageId, setActiveStageId] = useState<LifeStage['id']>('teen');
  const [contactInput, setContactInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [waitlistEntry, setWaitlistEntry] = useState<WaitlistRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as WaitlistRecord;
    } catch {
      return null;
    }
  });

  const stageIds: LifeStage['id'][] = ['teen', 'working', 'pcos', 'pregnancy', 'peri'];
  const activeStage = t.home.stages[activeStageId];
  const selectedStrap = STRAP_OPTIONS.find((strap) => strap.id === selectedStrapId) ?? STRAP_OPTIONS[0];
  const selectedStrapCopy = t.straps[selectedStrap.id as keyof typeof t.straps];

  const topPillars = [
    {
      id: 'stealth-mode',
      icon: 'eye-off',
      title: t.home.features.stealthTitle,
      subtitle: t.home.features.stealthSub,
      description: t.home.features.stealthDesc,
    },
    {
      id: 'voice-logging',
      icon: 'mic',
      title: t.home.features.voiceTitle,
      subtitle: t.home.features.voiceSub,
      description: t.home.features.voiceDesc,
    },
  ];

  const bottomPillars = [
    {
      id: 'pad-reminder',
      icon: 'clock',
      title: t.home.features.padTitle,
      subtitle: t.home.features.padSub,
      description: t.home.features.padDesc,
    },
    {
      id: 'pcos-tracker',
      icon: 'activity',
      title: t.home.features.pcosTitle,
      subtitle: t.home.features.pcosSub,
      description: t.home.features.pcosDesc,
    },
    {
      id: 'smart-sos',
      icon: 'shield',
      title: t.home.features.sosTitle,
      subtitle: t.home.features.sosSub,
      description: t.home.features.sosDesc,
    },
  ];

  const wellnessCards = [
    { id: 'iron', icon: 'leaf', title: t.home.wellnessCards.ironTitle, description: t.home.wellnessCards.ironDesc },
    { id: 'movement', icon: 'sparkles', title: t.home.wellnessCards.moveTitle, description: t.home.wellnessCards.moveDesc },
    { id: 'fasting', icon: 'calendar', title: t.home.wellnessCards.fastTitle, description: t.home.wellnessCards.fastDesc },
    { id: 'multilingual', icon: 'globe', title: t.home.wellnessCards.langTitle, description: t.home.wellnessCards.langDesc },
  ];

  const handleChooseEdition = (edition: EditionValue) => {
    onSelectEdition(edition);
    const el = document.getElementById('early-access');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEarlyAccess = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = contactInput.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digitsOnly = trimmed.replace(/[\s\-+()]/g, '');
    const isPhone = /^(91)?[6-9]\d{9}$/.test(digitsOnly) || /^\d{10,13}$/.test(digitsOnly);

    if (!isEmail && !isPhone) {
      setFormError(t.home.validationError);
      return;
    }

    setFormError(null);
    const record: WaitlistRecord = {
      contact: trimmed,
      edition: selectedEdition,
      strapId: selectedEdition === 'RITU Pro (₹2,999)' ? selectedStrap.id : undefined,
      savedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setWaitlistEntry(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota restrictions
    }
    setContactInput('');
  };

  const handleResetWaitlist = () => {
    setWaitlistEntry(null);
    setFormError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  const savedStrapLabel =
    waitlistEntry?.strapId && waitlistEntry.strapId in t.straps
      ? t.straps[waitlistEntry.strapId as keyof typeof t.straps].label
      : null;

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <HoverSection className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
              {t.home.heroKicker}
            </p>

            <h1 className="font-display text-[36px] leading-[46px] sm:text-[46px] sm:leading-[56px] lg:text-[52px] lg:leading-[62px] font-semibold text-light-primary text-balance tracking-[-0.01em]">
              {t.home.heroTitle}
            </h1>

            <p className="text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant text-pretty max-w-prose">
              {t.home.heroBody}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => handleChooseEdition(selectedEdition)}
                className="ritu-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-7 py-3.5 text-[14px] font-semibold whitespace-nowrap cursor-pointer hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.home.reserveCta}</span>
              </button>

              <a
                href="#compare"
                className="ritu-card-hover inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-7 py-3.5 text-[14px] font-semibold whitespace-nowrap hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                {t.home.compareCta}
              </a>
            </div>

            {/* Quiet Trust Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-light-outline-variant">
              <div className="flex flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="text-[15px] font-semibold text-light-primary">{t.home.trust1Title}</span>
                <span className="text-[13px] text-light-on-surface-variant">{t.home.trust1Sub}</span>
              </div>
              <div className="flex flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="text-[15px] font-semibold text-light-primary">{t.home.trust2Title}</span>
                <span className="text-[13px] text-light-on-surface-variant">{t.home.trust2Sub}</span>
              </div>
              <div className="flex flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="text-[15px] font-semibold text-light-primary">{t.home.trust3Title}</span>
                <span className="text-[13px] text-light-on-surface-variant">{t.home.trust3Sub}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="ritu-card-hover w-full rounded-[24px] bg-light-surface-container-low border border-light-outline-variant p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="ritu-media-hover relative flex-1 rounded-[18px] bg-light-surface-container">
                <ResilientImage
                  src={RITU_IMAGES.heroLifestyle}
                  alt="Woman wearing the RITU Pro rose-gold and maroon lotus smart band"
                  fallbackLabel="RITU Pro Smart Band"
                  className="ritu-media-img w-full h-full min-h-[280px] lg:min-h-[360px] object-cover aspect-[3/2]"
                />
              </div>
              <div className="px-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-light-primary">
                  {t.home.heroCaption}
                </span>
                <span className="font-mono text-[14px] font-medium text-light-secondary tabular-nums">
                  {t.home.heroPrice}
                </span>
              </div>
            </div>
          </div>
        </div>
      </HoverSection>

      {/* What Makes RITU Different */}
      <HoverSection id="features" className="py-16 bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
              {t.home.featuresKicker}
            </span>
            <h2 className="font-headline text-[30px] leading-[40px] sm:text-[36px] sm:leading-[46px] font-semibold text-light-primary text-balance">
              {t.home.featuresTitle}
            </h2>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {t.home.featuresBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {topPillars.map((pillar) => (
              <article
                key={pillar.id}
                className="ritu-card-hover h-full rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant p-7 sm:p-8 flex flex-col gap-4"
              >
                <div className="ritu-icon-bloom w-11 h-11 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
                  {renderFeatureIcon(pillar.icon, 'w-5 h-5')}
                </div>
                <header className="flex flex-col gap-1">
                  <h3 className="text-[20px] font-semibold text-light-primary">{pillar.title}</h3>
                  <p className="text-[13px] font-medium text-light-secondary">{pillar.subtitle}</p>
                </header>
                <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {bottomPillars.map((pillar) => (
              <article
                key={pillar.id}
                className="ritu-card-hover h-full rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4"
              >
                <div className="ritu-icon-bloom w-10 h-10 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
                  {renderFeatureIcon(pillar.icon, 'w-5 h-5')}
                </div>
                <header className="flex flex-col gap-1">
                  <h3 className="text-[19px] font-semibold text-light-primary">{pillar.title}</h3>
                  <p className="text-[13px] font-medium text-light-secondary">{pillar.subtitle}</p>
                </header>
                <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </HoverSection>

      {/* Two Products: RITU Lite & RITU Pro */}
      <HoverSection id="compare" className="py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3">
            <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
              {t.home.compareKicker}
            </span>
            <h2 className="font-headline text-[30px] leading-[40px] sm:text-[36px] sm:leading-[46px] font-semibold text-light-primary text-balance">
              {t.home.compareTitle}
            </h2>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {t.home.compareBody}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {RITU_EDITIONS.map((edition) => {
              const audience = edition.featured ? t.home.proAudience : t.home.liteAudience;
              const features = edition.featured ? t.home.proFeatures : t.home.liteFeatures;
              const ctaLabel = edition.featured ? t.home.proCta : t.home.liteCta;

              return (
                <article
                  key={edition.id}
                  className={`ritu-card-hover h-full rounded-[24px] bg-light-surface-container-lowest p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    edition.featured
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[13px] font-semibold text-light-secondary">
                          {audience}
                          {edition.featured ? ` · ${t.home.mostComplete}` : ''}
                        </span>
                        <h3 className="font-headline text-[26px] leading-[34px] font-semibold text-light-primary">
                          {edition.name}
                        </h3>
                      </div>
                      <span className="font-mono text-[24px] leading-[34px] font-semibold text-light-primary tabular-nums shrink-0">
                        {edition.price}
                      </span>
                    </div>

                    {edition.featured ? (
                      <div className="rounded-[18px] bg-light-surface-container-low p-3 flex flex-col gap-3">
                        <div className="ritu-media-hover relative w-full h-64 sm:h-72 rounded-[12px] bg-light-surface-container-low">
                          {STRAP_OPTIONS.map((strap) => {
                            const isActive = strap.id === selectedStrapId;
                            return (
                              <ResilientImage
                                key={strap.id}
                                src={strap.image}
                                alt={strap.imageAlt}
                                fallbackLabel={`RITU Pro · ${strap.label}`}
                                className={`ritu-media-img absolute inset-0 w-full h-full object-cover rounded-[12px] transition-opacity duration-300 ease-out ${
                                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                }`}
                              />
                            );
                          })}
                        </div>
                        <div className="px-1 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2" role="group" aria-label="Choose RITU Pro strap colour">
                            {STRAP_OPTIONS.map((strap) => {
                              const isSelected = strap.id === selectedStrapId;
                              const strapText = t.straps[strap.id as keyof typeof t.straps];
                              return (
                                <button
                                  key={strap.id}
                                  type="button"
                                  onClick={() => onSelectStrap(strap.id)}
                                  aria-label={`${strapText.label} — ${strapText.finish}`}
                                  aria-pressed={isSelected}
                                  title={`${strapText.label} (${strapText.finish})`}
                                  className={`w-7 h-7 rounded-full cursor-pointer transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                                    isSelected
                                      ? 'ring-2 ring-offset-2 ring-light-primary scale-105'
                                      : 'ring-1 ring-light-outline-variant hover:scale-110'
                                  } ${strap.swatchClass}`}
                                />
                              );
                            })}
                          </div>
                          <span className="text-[12px] font-semibold text-light-on-surface-variant whitespace-nowrap">
                            {selectedStrapCopy.label} · {selectedStrapCopy.finish}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="ritu-media-hover rounded-[18px] bg-light-surface-container-low p-3">
                        <ResilientImage
                          src={edition.image}
                          alt={edition.imageAlt}
                          fallbackLabel={edition.name}
                          className="ritu-media-img w-full h-64 sm:h-72 object-cover rounded-[12px]"
                        />
                      </div>
                    )}

                    <ul className="flex flex-col gap-3">
                      {features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-[15px] leading-[22px] text-light-on-surface">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => handleChooseEdition(edition.value)}
                      className={`ritu-btn-sheen w-full inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[14px] font-semibold cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        edition.featured
                          ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          : 'border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-surface-container'
                      }`}
                    >
                      {ctaLabel}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </HoverSection>

      {/* Designed for Her. Inspired by India. (Life Stages + Interactive Hardware Preview) */}
      <HoverSection id="stages" className="py-16 bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
              {t.home.stagesKicker}
            </span>
            <h2 className="font-headline text-[30px] leading-[40px] sm:text-[36px] sm:leading-[46px] font-semibold text-light-primary text-balance">
              {t.home.stagesTitle}
            </h2>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {t.home.stagesBody}
            </p>

            {/* Interactive Stage Tabs */}
            <div className="flex flex-col gap-4">
              <div
                role="tablist"
                aria-label={t.home.stagesTitle}
                className="flex flex-wrap gap-1.5 rounded-[16px] bg-light-surface-container p-1.5"
              >
                {stageIds.map((stageId) => {
                  const isActive = stageId === activeStageId;
                  return (
                    <button
                      key={stageId}
                      type="button"
                      role="tab"
                      id={`tab-${stageId}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${stageId}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveStageId(stageId)}
                      className={`rounded-full px-4 py-2 text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {t.home.stages[stageId].label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`panel-${activeStageId}`}
                aria-labelledby={`tab-${activeStageId}`}
                className="ritu-card-hover rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-2"
              >
                <h3 className="text-[17px] font-semibold text-light-primary">{activeStage.title}</h3>
                <p className="text-[15px] leading-[24px] text-light-on-surface-variant">{activeStage.desc}</p>
              </div>
            </div>

            {/* Hardware Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="ritu-card-hover rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant p-4 flex items-center gap-3">
                <span className="ritu-icon-tint text-light-primary shrink-0">
                  <BatteryCharging className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold text-light-primary tabular-nums">
                    {t.home.hwBatteryTitle}
                  </span>
                  <span className="text-[12px] text-light-on-surface-variant">{t.home.hwBatterySub}</span>
                </div>
              </div>
              <div className="ritu-card-hover rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant p-4 flex items-center gap-3">
                <span className="ritu-icon-tint text-light-primary shrink-0">
                  <Flower2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold text-light-primary">{t.home.hwStrapsTitle}</span>
                  <span className="text-[12px] text-light-on-surface-variant">{t.home.hwStrapsSub}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="ritu-card-hover rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 flex flex-col gap-4">
              <div className="ritu-media-hover rounded-[18px] bg-light-surface">
                <ResilientImage
                  src={RITU_IMAGES.hardwareExplosion}
                  alt="RITU exploded hardware view showing Smart AI chip, 7-10 day battery, multi-sensor suite, and interchangeable straps"
                  fallbackLabel={t.home.hwPreviewTitle}
                  className="ritu-media-img w-full rounded-[18px] object-cover aspect-[3/2]"
                />
              </div>
              <div className="px-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-[14px] font-semibold text-light-primary">
                    {t.home.hwPreviewTitle}
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant">
                    {t.home.hwPreviewSub}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('hardware', 'explosion-stage')}
                  className="ritu-btn-sheen inline-flex items-center gap-2 rounded-full bg-light-surface-container text-light-primary px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap cursor-pointer hover:bg-light-primary hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>{t.home.exploreInsideBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </HoverSection>

      {/* Indian Wellness Section */}
      <HoverSection id="wellness" className="py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="ritu-kicker text-[13px] font-semibold text-light-secondary tracking-wide">
                {t.home.wellnessKicker}
              </span>
              <h2 className="font-headline text-[30px] leading-[40px] sm:text-[36px] sm:leading-[46px] font-semibold text-light-primary text-balance">
                {t.home.wellnessTitle}
              </h2>
            </div>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant max-w-sm">
              {t.home.wellnessBody}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {wellnessCards.map((card) => (
              <div
                key={card.id}
                className="ritu-card-hover rounded-[20px] bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-3"
              >
                <span className="ritu-icon-tint text-light-primary">{renderFeatureIcon(card.icon, 'w-5 h-5')}</span>
                <h3 className="text-[16px] font-semibold text-light-primary">{card.title}</h3>
                <p className="text-[13px] leading-[21px] text-light-on-surface-variant">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </HoverSection>

      {/* Early Access CTA Band */}
      <HoverSection
        id="early-access"
        variant="dark"
        className="py-16 bg-light-primary text-light-on-primary scroll-mt-16"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center gap-6">
          <span className="ritu-kicker text-[13px] font-semibold text-light-secondary-container tracking-wide">
            {t.home.ctaKicker}
          </span>

          <h2 className="font-display text-[32px] leading-[40px] sm:text-[42px] sm:leading-[50px] font-semibold text-light-on-primary text-balance">
            {t.home.ctaTitle}
          </h2>

          <p className="text-[16px] sm:text-[18px] leading-[28px] text-light-inverse-on-surface max-w-xl text-pretty">
            {t.home.ctaBody}
          </p>

          {waitlistEntry ? (
            <div className="ritu-card-hover w-full max-w-xl rounded-[24px] bg-light-surface-container-lowest text-light-on-surface p-6 flex flex-col items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-light-primary" aria-hidden="true" />
              <p className="text-[16px] font-semibold text-light-primary">
                {t.home.waitlistConfirmed}
              </p>
              <p className="text-[14px] text-light-on-surface-variant">
                {t.home.reservedFor}{' '}
                <span className="font-semibold text-light-primary">{waitlistEntry.edition}</span>
                {savedStrapLabel ? ` · ${savedStrapLabel}` : ''} · {waitlistEntry.contact} ·{' '}
                {t.home.savedPrefix} {waitlistEntry.savedAt}
              </p>
              <button
                type="button"
                onClick={handleResetWaitlist}
                className="mt-1 text-[13px] font-semibold text-light-secondary underline underline-offset-4 hover:text-light-primary cursor-pointer"
              >
                {t.home.updateBtn}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleEarlyAccess}
              noValidate
              className="w-full max-w-2xl bg-light-surface-container-lowest text-light-on-surface rounded-[28px] p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.3)]"
            >
              <label htmlFor="contact-input" className="sr-only">
                {t.home.inputPlaceholder}
              </label>
              <input
                id="contact-input"
                type="text"
                value={contactInput}
                onChange={(e) => {
                  setContactInput(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder={t.home.inputPlaceholder}
                className="flex-1 min-w-0 rounded-full border border-light-outline-variant bg-light-surface px-5 py-3 text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
              <label htmlFor="edition-select" className="sr-only">
                {t.home.compareTitle}
              </label>
              <select
                id="edition-select"
                value={selectedEdition}
                onChange={(e) => onSelectEdition(e.target.value as EditionValue)}
                className="rounded-full border border-light-outline-variant bg-light-surface px-4 py-3 text-[14px] font-semibold text-light-on-surface cursor-pointer focus:outline-none focus:ring-2 focus:ring-light-primary"
              >
                <option value="RITU Lite (₹1,499)">RITU Lite (₹1,499)</option>
                <option value="RITU Pro (₹2,999)">RITU Pro (₹2,999)</option>
              </select>
              <button
                type="submit"
                className="ritu-btn-sheen inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 text-[14px] font-semibold whitespace-nowrap cursor-pointer hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                {t.home.joinWaitlist}
              </button>
            </form>
          )}

          {formError && (
            <p role="alert" className="text-[14px] font-medium text-light-secondary-container">
              {formError}
            </p>
          )}
        </div>
      </HoverSection>
    </main>
  );
}
