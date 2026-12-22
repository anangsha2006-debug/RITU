import { HARDWARE_LAYERS } from '../data/rituData';

interface HardwareLayersSvgProps {
  explosionProgress: number;
  activeLayerIndex: number;
  onFocusLayer: (index: number) => void;
  bandColor: string;
  motifColor: string;
  spreadScale: number;
}

export function HardwareLayersSvg({
  explosionProgress,
  activeLayerIndex,
  onFocusLayer,
  bandColor,
  motifColor,
  spreadScale,
}: HardwareLayersSvgProps) {
  const factor = explosionProgress / 100;

  const getLayerStyle = (index: number) => {
    const layer = HARDWARE_LAYERS[index];
    const dx = Math.round(layer.offsetX * factor * spreadScale);
    const dy = Math.round(layer.offsetY * factor * spreadScale);
    const scale = index === activeLayerIndex ? 1.05 : 1;
    const opacity = index === activeLayerIndex || explosionProgress > 18 ? 1 : 0.94;
    return {
      transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
      zIndex: (5 - index) * 10,
      opacity,
    };
  };

  return (
    <div className="relative w-full h-[420px] sm:h-[460px] flex items-center justify-center select-none">
      {/* Subtle diagonal guide rail visible as layers separate */}
      <div
        aria-hidden="true"
        className="absolute w-[62%] max-w-[480px] h-[1px] bg-gradient-to-r from-transparent via-light-outline-variant to-transparent rotate-[5.7deg] pointer-events-none transition-opacity duration-200"
        style={{ opacity: factor * 0.85 }}
      />

      {/* LAYER 5 (Backmost): Premium Metal Frame & Floral Strap */}
      <button
        type="button"
        onClick={() => onFocusLayer(4)}
        aria-label="Inspect Layer 5: Premium Metal Frame and Strap"
        aria-pressed={activeLayerIndex === 4}
        className="hw-layer absolute flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-2xl"
        style={getLayerStyle(4)}
      >
        <svg
          width="240"
          height="340"
          viewBox="0 0 240 340"
          fill="none"
          className={`transition-all duration-200 ${
            activeLayerIndex === 4 ? 'drop-shadow-[0_18px_28px_rgba(89,0,27,0.22)]' : 'drop-shadow-[0_10px_18px_rgba(89,0,27,0.12)]'
          }`}
        >
          {/* Strap top & bottom */}
          <path d="M88 30C88 18 152 18 152 30L148 100H92L88 30Z" fill={bandColor} />
          <path d="M92 240H148L152 310C152 322 88 322 88 310L92 240Z" fill={bandColor} />
          {/* Floral lotus motif on strap */}
          <path d="M120 45C116 55 116 65 120 75C124 65 124 55 120 45Z" fill={motifColor} opacity="0.85" />
          <path d="M120 72C112 66 108 60 109 53C115 56 118 63 120 72Z" fill={motifColor} opacity="0.55" />
          <path d="M120 72C128 66 132 60 131 53C125 56 122 63 120 72Z" fill={motifColor} opacity="0.55" />
          <path d="M120 265C116 275 116 285 120 295C124 285 124 275 120 265Z" fill={motifColor} opacity="0.85" />
          <path d="M120 292C112 286 108 280 109 273C115 276 118 283 120 292Z" fill={motifColor} opacity="0.55" />
          <path d="M120 292C128 286 132 280 131 273C125 276 122 283 120 292Z" fill={motifColor} opacity="0.55" />
          {/* Rose-Gold Metal Bezel Housing */}
          <rect x="74" y="88" width="92" height="164" rx="46" fill="#C48463" stroke="#875134" strokeWidth="2" />
          <rect x="82" y="96" width="76" height="148" rx="38" fill="#3D2C2F" stroke="#FEB692" strokeWidth="1.5" />
          {/* Sculpted Lotus Lug */}
          <path d="M120 250C115 242 115 236 120 230C125 236 125 242 120 250Z" fill="#FEB692" />
          <path d="M120 250C110 245 107 240 109 235C114 238 117 243 120 250Z" fill="#C48463" />
          <path d="M120 250C130 245 133 240 131 235C126 238 123 243 120 250Z" fill="#C48463" />
          {/* Top Lotus Lug */}
          <path d="M120 90C115 98 115 104 120 110C125 104 125 98 120 90Z" fill="#FEB692" />
        </svg>
      </button>

      {/* LAYER 4: Multi-Sensor Suite */}
      <button
        type="button"
        onClick={() => onFocusLayer(3)}
        aria-label="Inspect Layer 4: Multi-Sensor Suite"
        aria-pressed={activeLayerIndex === 3}
        className="hw-layer absolute flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-2xl"
        style={getLayerStyle(3)}
      >
        <svg
          width="104"
          height="156"
          viewBox="0 0 104 156"
          fill="none"
          className={`transition-all duration-200 ${
            activeLayerIndex === 3 ? 'drop-shadow-[0_18px_28px_rgba(89,0,27,0.28)]' : 'drop-shadow-[0_10px_18px_rgba(89,0,27,0.14)]'
          }`}
        >
          <rect x="14" y="14" width="76" height="128" rx="34" fill="#26181A" stroke="#C48463" strokeWidth="2" />
          <rect x="30" y="48" width="44" height="60" rx="12" fill="#170A0D" stroke="#875134" strokeWidth="1.5" />
          <circle cx="52" cy="66" r="7" fill="#D45B7A" />
          <circle cx="52" cy="88" r="7" fill="#C48463" />
          <circle cx="42" cy="122" r="3.5" fill="#FEB692" />
          <circle cx="62" cy="122" r="3.5" fill="#FEB692" />
        </svg>
      </button>

      {/* LAYER 3: Long-Lasting Battery */}
      <button
        type="button"
        onClick={() => onFocusLayer(2)}
        aria-label="Inspect Layer 3: Long-Lasting Battery"
        aria-pressed={activeLayerIndex === 2}
        className="hw-layer absolute flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-2xl"
        style={getLayerStyle(2)}
      >
        <svg
          width="96"
          height="146"
          viewBox="0 0 96 146"
          fill="none"
          className={`transition-all duration-200 ${
            activeLayerIndex === 2 ? 'drop-shadow-[0_18px_28px_rgba(89,0,27,0.25)]' : 'drop-shadow-[0_10px_18px_rgba(89,0,27,0.12)]'
          }`}
        >
          <rect x="16" y="16" width="64" height="114" rx="12" fill="#EED4D7" stroke="#897173" strokeWidth="2" />
          <rect x="22" y="22" width="52" height="102" rx="8" fill="#FFF8F7" />
          <path d="M48 52C45 58 44 63 48 69C52 63 51 58 48 52Z" fill="#59001B" />
          <path d="M48 69C42 66 39 62 38 57C42 58 45 62 48 69Z" fill="#C48463" />
          <path d="M48 69C54 66 57 62 58 57C54 58 51 62 48 69Z" fill="#C48463" />
          <text x="48" y="88" textAnchor="middle" fill="#59001B" fontFamily="Playfair Display, serif" fontSize="13" fontWeight="600">
            RITU
          </text>
          <text x="48" y="103" textAnchor="middle" fill="#875134" fontFamily="Source Code Pro, monospace" fontSize="7.5">
            7–10 DAYS
          </text>
        </svg>
      </button>

      {/* LAYER 2: Smart AI Chip */}
      <button
        type="button"
        onClick={() => onFocusLayer(1)}
        aria-label="Inspect Layer 2: Smart AI Chip"
        aria-pressed={activeLayerIndex === 1}
        className="hw-layer absolute flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-2xl"
        style={getLayerStyle(1)}
      >
        <svg
          width="96"
          height="148"
          viewBox="0 0 96 148"
          fill="none"
          className={`transition-all duration-200 ${
            activeLayerIndex === 1 ? 'drop-shadow-[0_18px_28px_rgba(89,0,27,0.28)]' : 'drop-shadow-[0_10px_18px_rgba(89,0,27,0.14)]'
          }`}
        >
          <rect x="18" y="14" width="60" height="120" rx="14" fill="#26181A" stroke="#C48463" strokeWidth="1.5" />
          <path d="M32 30H64M32 42H52M48 18V42M30 96H66M48 96V122" stroke="#C48463" strokeWidth="1.5" opacity="0.85" />
          <rect x="33" y="54" width="30" height="30" rx="4" fill="#3D2C2F" stroke="#FEB692" strokeWidth="1.5" />
          <rect x="40" y="61" width="16" height="16" rx="2" fill="#7A172F" />
          <circle cx="32" cy="112" r="4" fill="#FEB692" />
          <circle cx="64" cy="112" r="4" fill="#FEB692" />
        </svg>
      </button>

      {/* LAYER 1 (Frontmost): AMOLED Touch Display */}
      <button
        type="button"
        onClick={() => onFocusLayer(0)}
        aria-label="Inspect Layer 1: AMOLED Touch Display"
        aria-pressed={activeLayerIndex === 0}
        className="hw-layer absolute flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-2xl"
        style={getLayerStyle(0)}
      >
        <svg
          width="108"
          height="176"
          viewBox="0 0 108 176"
          fill="none"
          className={`transition-all duration-200 ${
            activeLayerIndex === 0 ? 'drop-shadow-[0_20px_30px_rgba(89,0,27,0.3)]' : 'drop-shadow-[0_12px_20px_rgba(89,0,27,0.16)]'
          }`}
        >
          <rect x="12" y="12" width="84" height="152" rx="42" fill="#170A0D" stroke="#C48463" strokeWidth="2.5" />
          <path d="M26 42C26 30 35 22 48 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          <path d="M54 44C50 52 49 58 54 66C59 58 58 52 54 44Z" fill="#FF8597" />
          <path d="M54 66C46 62 41 56 40 49C46 51 50 56 54 66Z" fill="#D45B7A" />
          <path d="M54 66C62 62 67 56 68 49C62 51 58 56 54 66Z" fill="#D45B7A" />
          <text x="54" y="92" textAnchor="middle" fill="#FFFFFF" fontFamily="Raleway, sans-serif" fontSize="18" fontWeight="600">
            10:24
          </text>
          <text x="54" y="108" textAnchor="middle" fill="#DCC0C2" fontFamily="Raleway, sans-serif" fontSize="9">
            Tue, 17 Jun
          </text>
          <path
            d="M56 122C52.5 122 50 124.8 50 128C50 131.2 52.5 134 56 134C53.8 132.8 53 130.5 53 128C53 125.5 53.8 123.2 56 122Z"
            fill="#FF8597"
          />
          <text x="54" y="148" textAnchor="middle" fill="#C48463" fontFamily="Playfair Display, serif" fontSize="9" fontWeight="600">
            RITU
          </text>
        </svg>
      </button>
    </div>
  );
}
