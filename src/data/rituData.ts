export type AppView = 'home' | 'hardware';

export type EditionValue = 'RITU Lite (₹1,499)' | 'RITU Pro (₹2,999)';

export const RITU_IMAGES = {
  heroLifestyle: '/src/assets/images/ritu_hero_lifestyle_1797912665842.jpg',
  liteBand: '/src/assets/images/ritu_lite_band_1797912665878.jpg',
  proBand: '/src/assets/images/ritu_pro_band_1797912667109.jpg',
  proChampagneMetal: '/src/assets/images/ritu_pro_champagne_metal_1797913232182.jpg',
  proBlushRose: '/src/assets/images/ritu_pro_blush_rose_1797913231120.jpg',
  proDeepEspresso: '/src/assets/images/ritu_pro_deep_espresso_1797913232766.jpg',
  proWarmSand: '/src/assets/images/ritu_pro_warm_sand_1797913233607.jpg',
  hardwareExplosion: '/src/assets/images/ritu_hardware_explosion_1797912666933.jpg',
} as const;

export interface FeaturePillar {
  id: string;
  icon: 'eye-off' | 'mic' | 'clock' | 'activity' | 'shield';
  title: string;
  subtitle: string;
  description: string;
}

export const TOP_FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'stealth-mode',
    icon: 'eye-off',
    title: 'Stealth Mode',
    subtitle: 'Complete discretion in public and at home',
    description:
      'Your personal health information stays private. No embarrassing period notifications on your wrist—only a subtle lotus icon or gentle moon glow that only you understand.',
  },
  {
    id: 'voice-logging',
    icon: 'mic',
    title: 'Voice Logging in 9 Indian Languages',
    subtitle: 'Hands-free, natural, and effortless',
    description:
      'Simply speak about your cramps, mood, or flow in Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, or English. RITU listens and logs it for you.',
  },
];

export const BOTTOM_FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'pad-reminder',
    icon: 'clock',
    title: 'Pad Change Reminder',
    subtitle: 'Gentle 4–6 hour vibration',
    description:
      "Silent wrist vibrations remind you when it's time to change your pad, helping prevent leaks and discomfort during long college or office hours.",
  },
  {
    id: 'pcos-tracker',
    icon: 'activity',
    title: 'PCOS Pattern Tracker',
    subtitle: 'Doctor-ready health reports',
    description:
      'Monitor irregular cycles, weight shifts, acne, and fatigue over months, then export a clear, downloadable summary for your gynecologist.',
  },
  {
    id: 'smart-sos',
    icon: 'shield',
    title: 'Smart SOS & Washroom Finder',
    subtitle: 'Safety & hygiene anywhere',
    description:
      'One-tap emergency SMS alerts with live location sharing and fake-call exit, plus a community-powered map of clean washrooms and pad facilities.',
  },
];

export interface EditionData {
  id: 'lite' | 'pro';
  value: EditionValue;
  audience: string;
  name: string;
  price: string;
  highlight?: string;
  image: string;
  imageAlt: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
}

export const RITU_EDITIONS: EditionData[] = [
  {
    id: 'lite',
    value: 'RITU Lite (₹1,499)',
    audience: 'For School & College Girls',
    name: 'RITU Lite',
    price: '₹1,499',
    image: RITU_IMAGES.liteBand,
    imageAlt:
      'RITU Lite screen-free smart band in maroon floral strap with rose-gold bezel and stealth moon LED',
    features: [
      'No Screen, Stealth Moon LED (exam & classroom friendly)',
      'Period Prediction + Pad Change Timer',
      'Voice Logging in 9 Indian Languages',
      'SOS by SMS + Instant Fake Call',
      '10–12 Day Battery Life',
    ],
    ctaLabel: 'Notify Me for RITU Lite',
    featured: false,
  },
  {
    id: 'pro',
    value: 'RITU Pro (₹2,999)',
    audience: 'For Working & Older Women',
    name: 'RITU Pro',
    price: '₹2,999',
    highlight: 'Most Complete',
    image: RITU_IMAGES.proBand,
    imageAlt:
      'RITU Pro AMOLED smart band with Lotus watch face, rose-gold lotus lug, and maroon floral strap',
    features: [
      'AMOLED Touch Display with Lotus Watch Face',
      'Downloadable PCOS Pattern Report for Doctor',
      'Heart Rate, Stress, SpO2 & Sleep Tracking',
      'Pregnancy, Postpartum & Perimenopause Mode',
      'Smart SOS + Washroom & Pad Finder',
    ],
    ctaLabel: 'Notify Me for RITU Pro',
    featured: true,
  },
];

export interface LifeStage {
  id: 'teen' | 'working' | 'pcos' | 'pregnancy' | 'peri';
  label: string;
  title: string;
  description: string;
}

export const LIFE_STAGES: LifeStage[] = [
  {
    id: 'teen',
    label: 'Teen (12–18)',
    title: 'First Periods & Campus Confidence',
    description:
      'Gentle cycle predictions, classroom-discreet Stealth Mode, pad change reminders, and one-tap SOS alerts for tuition and hostel commutes.',
  },
  {
    id: 'working',
    label: 'Working (19–35)',
    title: 'Workdays, Travel & Balance',
    description:
      'Stress, sleep, and SpO2 insights alongside a community map of clean washrooms and pad facilities when commuting across cities.',
  },
  {
    id: 'pcos',
    label: 'PCOS & Thyroid',
    title: 'Clarity for Irregular Cycles',
    description:
      'Track cycle gaps, skin flare-ups, weight changes, and energy dips—compiled into a clean PDF health report for your doctor.',
  },
  {
    id: 'pregnancy',
    label: 'Pregnancy',
    title: 'Pregnancy & Postpartum Care',
    description:
      'Restorative sleep tracking, gentle hydration and iron-rich diet nudges, and postpartum recovery check-ins in your preferred Indian language.',
  },
  {
    id: 'peri',
    label: 'Perimenopause',
    title: 'Navigating Perimenopause (35–50)',
    description:
      'Monitor shifting cycle rhythms, temperature changes, sleep quality, and resting heart rate with calm, actionable guidance.',
  },
];

export interface WellnessCard {
  id: string;
  icon: 'leaf' | 'sparkles' | 'calendar' | 'globe';
  title: string;
  description: string;
}

export const WELLNESS_CARDS: WellnessCard[] = [
  {
    id: 'iron',
    icon: 'leaf',
    title: 'Anaemia & Iron Support',
    description:
      'Reminders featuring palak, dates, jaggery, and pomegranate to rebuild iron stores after your cycle.',
  },
  {
    id: 'movement',
    icon: 'sparkles',
    title: 'Cycle-Synced Movement',
    description:
      'Gentle yoga, breathing, and walking goals that adapt to cramps, luteal fatigue, or high-energy days.',
  },
  {
    id: 'fasting',
    icon: 'calendar',
    title: 'Fasting & Festival Mode',
    description:
      'Respectful hydration and energy pacing during Navratri, Karwa Chauth, or Ramzan fasting days.',
  },
  {
    id: 'multilingual',
    icon: 'globe',
    title: 'Multilingual Companion App',
    description:
      'Simple, warm interface in 9 Indian languages so mothers, daughters, and sisters feel right at home.',
  },
];

export interface HardwareLayer {
  index: number;
  badge: string;
  shortLabel: string;
  chapterLabel: string;
  icon: 'watch' | 'cpu' | 'battery' | 'radio' | 'shield';
  title: string;
  captionTitle: string;
  description: string;
  specDetail: string;
  offsetX: number;
  offsetY: number;
}

export const HARDWARE_LAYERS: HardwareLayer[] = [
  {
    index: 0,
    badge: 'Layer 1 / 5',
    shortLabel: '1. Display',
    chapterLabel: '01 · Display',
    icon: 'watch',
    title: 'AMOLED Touch Display',
    captionTitle: 'AMOLED Touch Display — Brilliant & Discreet',
    description:
      'Brilliant in sunlight, discreet in public. Stealth Mode replaces period alerts with a gentle lotus & crescent moon icon, while Voice Logging captures cramps and mood in 9 Indian languages.',
    specDetail: 'Curved tempered glass · Ambient lotus & moon stealth glow',
    offsetX: -220,
    offsetY: -22,
  },
  {
    index: 1,
    badge: 'Layer 2 / 5',
    shortLabel: '2. Smart AI Chip',
    chapterLabel: '02 · Intelligence',
    icon: 'cpu',
    title: 'Smart AI Chip',
    captionTitle: 'Smart AI Chip — Insights & PCOS Predictions',
    description:
      'On-device cycle intelligence that learns your unique rhythm, powers the PCOS Pattern Report for your gynecologist, and triggers gentle 4–6 hour pad change vibrations.',
    specDetail: 'On-device encrypted voice & cycle prediction engine',
    offsetX: -110,
    offsetY: -11,
  },
  {
    index: 2,
    badge: 'Layer 3 / 5',
    shortLabel: '3. 10-Day Battery',
    chapterLabel: '03 · Endurance',
    icon: 'battery',
    title: 'Long-Lasting Battery',
    captionTitle: 'Long-Lasting Battery — 7–10 Days + Quick Charge',
    description:
      'Up to 7–10 days on RITU Pro (10–12 days on RITU Lite) with Quick Charge—just 10 minutes on the charger gives a full day of cycle & SOS protection.',
    specDetail: '10 min fast charge = 1 full day of cycle & SOS alerts',
    offsetX: 0,
    offsetY: 0,
  },
  {
    index: 3,
    badge: 'Layer 4 / 5',
    shortLabel: '4. Multi-Sensor',
    chapterLabel: '04 · Biometrics',
    icon: 'radio',
    title: 'Multi-Sensor Suite',
    captionTitle: 'Multi-Sensor Suite — Heart Rate, Temp & SpO2',
    description:
      'Continuous heart rate, skin temperature shifts, SpO2, stress, and sleep tracking calibrated for anaemia awareness, pregnancy, and perimenopause.',
    specDetail: 'Optical PPG · Skin temperature · Magnetic pogo pins',
    offsetX: 110,
    offsetY: 11,
  },
  {
    index: 4,
    badge: 'Layer 5 / 5',
    shortLabel: '5. Metal Frame',
    chapterLabel: '05 · Craft & Safety',
    icon: 'shield',
    title: 'Rose-Gold Frame & SOS',
    captionTitle: 'Rose-Gold Frame & Strap — Bangle-Inspired Design',
    description:
      'A sleek bangle-inspired metal frame with interchangeable straps, paired with one-tap SMS SOS location alerts and a nearby Washroom & Pad Finder.',
    specDetail: 'Sculpted rose-gold lotus lug · Quick-release straps',
    offsetX: 220,
    offsetY: 22,
  },
];

export interface StrapOption {
  id: string;
  label: string;
  finish: string;
  bandColor: string;
  motifColor: string;
  swatchClass: string;
  image: string;
  imageAlt: string;
}

export const STRAP_OPTIONS: StrapOption[] = [
  {
    id: 'traditional-kada',
    label: 'Traditional Kada',
    finish: 'Maroon floral',
    bandColor: '#650421',
    motifColor: '#D45B7A',
    swatchClass: 'bg-light-primary-container',
    image: RITU_IMAGES.proBand,
    imageAlt: 'RITU Pro smart band in Traditional Kada maroon floral strap with rose-gold lotus bezel',
  },
  {
    id: 'elegant-metal',
    label: 'Elegant Metal',
    finish: 'Champagne mesh',
    bandColor: '#C48463',
    motifColor: '#FEB692',
    swatchClass: 'bg-rose-gold',
    image: RITU_IMAGES.proChampagneMetal,
    imageAlt: 'RITU Pro smart band in Elegant Metal champagne rose-gold Milanese mesh strap',
  },
  {
    id: 'everyday-silicone',
    label: 'Everyday Silicone',
    finish: 'Blush rose',
    bandColor: '#D45B7A',
    motifColor: '#FFD9DF',
    swatchClass: 'bg-lotus-pink',
    image: RITU_IMAGES.proBlushRose,
    imageAlt: 'RITU Pro smart band in Everyday Silicone blush rose floral strap',
  },
  {
    id: 'office-formal',
    label: 'Office Formal',
    finish: 'Deep espresso',
    bandColor: '#26181A',
    motifColor: '#897173',
    swatchClass: 'bg-light-on-surface',
    image: RITU_IMAGES.proDeepEspresso,
    imageAlt: 'RITU Pro smart band in Office Formal deep espresso stitched leather strap',
  },
  {
    id: 'subtle-classic',
    label: 'Subtle Classic',
    finish: 'Warm sand',
    bandColor: '#875134',
    motifColor: '#FEB692',
    swatchClass: 'bg-light-secondary',
    image: RITU_IMAGES.proWarmSand,
    imageAlt: 'RITU Pro smart band in Subtle Classic warm sand embossed floral strap',
  },
];

export interface PrivacyPillar {
  id: string;
  icon: 'eye-off' | 'lock' | 'shield-check';
  title: string;
  description: string;
}

export const PRIVACY_PILLARS: PrivacyPillar[] = [
  {
    id: 'zero-text',
    icon: 'eye-off',
    title: 'Zero Embarrassing Text Notifications',
    description:
      'Pad change reminders and cycle start alerts never display words like "Period" or "Flow" on your wrist—only a subtle lotus symbol or crescent moon LED on RITU Lite.',
  },
  {
    id: 'app-lock',
    icon: 'lock',
    title: 'On-Device Voice & Family-Safe App Lock',
    description:
      'Voice logs in 9 Indian languages are encrypted on-device and protected by a separate PIN or biometric lock inside the RITU app—ideal when sharing phones at home.',
  },
  {
    id: 'consent-reports',
    icon: 'shield-check',
    title: 'Consent-First Doctor Reports',
    description:
      'Your PCOS Pattern Report and cycle history are never sold or shared with advertisers. Export a clean clinical PDF only when you hand it to your doctor.',
  },
];
