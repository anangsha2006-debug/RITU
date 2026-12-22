export type LanguageCode = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu' | 'kn' | 'ml' | 'pa';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi' },
];

export interface TranslationDictionary {
  nav: {
    whyRitu: string;
    liteAndPro: string;
    hardware: string;
    hardwareExplosion: string;
    wellness: string;
    indianWellness: string;
    privacy: string;
    joinEarlyAccess: string;
    selectLanguage: string;
  };
  footer: {
    tagline: string;
    hardwareCutaway: string;
    liteAndPro: string;
    madeForIndia: string;
    madeWithLove: string;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroBody: string;
    reserveCta: string;
    compareCta: string;
    trust1Title: string;
    trust1Sub: string;
    trust2Title: string;
    trust2Sub: string;
    trust3Title: string;
    trust3Sub: string;
    heroCaption: string;
    heroPrice: string;
    featuresKicker: string;
    featuresTitle: string;
    featuresBody: string;
    features: {
      stealthTitle: string;
      stealthSub: string;
      stealthDesc: string;
      voiceTitle: string;
      voiceSub: string;
      voiceDesc: string;
      padTitle: string;
      padSub: string;
      padDesc: string;
      pcosTitle: string;
      pcosSub: string;
      pcosDesc: string;
      sosTitle: string;
      sosSub: string;
      sosDesc: string;
    };
    compareKicker: string;
    compareTitle: string;
    compareBody: string;
    liteAudience: string;
    liteFeatures: string[];
    liteCta: string;
    proAudience: string;
    mostComplete: string;
    proFeatures: string[];
    proCta: string;
    stagesKicker: string;
    stagesTitle: string;
    stagesBody: string;
    stages: {
      teen: { label: string; title: string; desc: string };
      working: { label: string; title: string; desc: string };
      pcos: { label: string; title: string; desc: string };
      pregnancy: { label: string; title: string; desc: string };
      peri: { label: string; title: string; desc: string };
    };
    hwBatteryTitle: string;
    hwBatterySub: string;
    hwStrapsTitle: string;
    hwStrapsSub: string;
    hwPreviewTitle: string;
    hwPreviewSub: string;
    exploreInsideBtn: string;
    wellnessKicker: string;
    wellnessTitle: string;
    wellnessBody: string;
    wellnessCards: {
      ironTitle: string;
      ironDesc: string;
      moveTitle: string;
      moveDesc: string;
      fastTitle: string;
      fastDesc: string;
      langTitle: string;
      langDesc: string;
    };
    ctaKicker: string;
    ctaTitle: string;
    ctaBody: string;
    inputPlaceholder: string;
    joinWaitlist: string;
    validationError: string;
    waitlistConfirmed: string;
    reservedFor: string;
    savedPrefix: string;
    updateBtn: string;
  };
  straps: Record<
    'traditional-kada' | 'elegant-metal' | 'everyday-silicone' | 'office-formal' | 'subtle-classic',
    { label: string; finish: string }
  >;
  hardware: {
    backToOverview: string;
    introKicker: string;
    introTitle: string;
    introBody: string;
    progressLabel: string;
    assembled: string;
    fullExplode: string;
    cutawayTitle: string;
    cutawayHint: string;
    layers: {
      badge: string;
      shortLabel: string;
      chapterLabel: string;
      title: string;
      captionTitle: string;
      description: string;
      specDetail: string;
    }[];
    strapsKicker: string;
    strapsTitle: string;
    strapsBody: string;
    blueprintTitle: string;
    colourPreviewTab: string;
    blueprintTab: string;
    privacyKicker: string;
    privacyTitle: string;
    privacyBody: string;
    wristPreviewTitle: string;
    stealthOn: string;
    ordinaryBand: string;
    stealthTitle: string;
    stealthDesc: string;
    stealthBadge: string;
    ordinaryTitle: string;
    ordinaryDesc: string;
    ordinaryBadge: string;
    privacyPillars: {
      title: string;
      description: string;
    }[];
  };
}
