import type { PortfolioProject } from '../data/portfolio';

interface ProjectArtworkProps {
  type: PortfolioProject['visualType'];
  title: string;
}

/**
 * Crisp domain-authentic architectural UI preview artwork in obsidian & cobalt tones.
 * Renders cleanly with zero external network dependencies and elevates on 3D card hover.
 */
export function ProjectArtwork({ type, title }: ProjectArtworkProps) {
  switch (type) {
    case 'fintech':
      return (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${title} financial chart preview`}
          className="h-full w-full rounded-xl object-cover"
        >
          <defs>
            <linearGradient id="fin-bg" x1="0" y1="0" x2="420" y2="210" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0c2046" />
              <stop offset="1" stopColor="#040a18" />
            </linearGradient>
            <linearGradient id="fin-area" x1="0" y1="44" x2="0" y2="176" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" stopOpacity="0.42" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="420" height="210" rx="12" fill="url(#fin-bg)" />
          <path d="M24 166 H396 M24 126 H396 M24 86 H396 M24 46 H396" stroke="#1e3a8a" strokeOpacity="0.4" strokeDasharray="4 4" />
          <path d="M28 152 L82 134 L132 142 L188 98 L240 108 L298 66 L388 46 L388 176 L28 176 Z" fill="url(#fin-area)" />
          <path
            d="M28 152 L82 134 L132 142 L188 98 L240 108 L298 66 L388 46"
            stroke="#60a5fa"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Candlestick accents */}
          <line x1="82" y1="118" x2="82" y2="152" stroke="#60a5fa" strokeWidth="1.5" />
          <rect x="77" y="126" width="10" height="18" rx="2" fill="#3b82f6" />
          <line x1="188" y1="80" x2="188" y2="118" stroke="#93c5fd" strokeWidth="1.5" />
          <rect x="183" y="88" width="10" height="22" rx="2" fill="#60a5fa" />
          <line x1="298" y1="48" x2="298" y2="92" stroke="#93c5fd" strokeWidth="1.5" />
          <rect x="293" y="56" width="10" height="24" rx="2" fill="#93c5fd" />
          <circle cx="388" cy="46" r="4.5" fill="#bfdbfe" />
          <rect x="24" y="18" width="112" height="18" rx="4" fill="#071329" stroke="#2563eb" strokeOpacity="0.45" />
          <rect x="34" y="25" width="54" height="4" rx="2" fill="#93c5fd" />
          <rect x="96" y="25" width="28" height="4" rx="2" fill="#3b82f6" />
        </svg>
      );
    case 'lms':
      return (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${title} learning platform preview`}
          className="h-full w-full rounded-xl object-cover"
        >
          <rect width="420" height="210" rx="12" fill="#061228" />
          {/* Video player panel */}
          <rect x="22" y="22" width="234" height="136" rx="10" fill="#0b1f44" stroke="#2563eb" strokeOpacity="0.45" />
          <circle cx="139" cy="90" r="24" fill="#2563eb" fillOpacity="0.22" stroke="#60a5fa" strokeWidth="1.5" />
          <path d="M133 80 L152 90 L133 100 Z" fill="#93c5fd" />
          {/* Progress bar */}
          <rect x="22" y="170" width="234" height="7" rx="3.5" fill="#172554" />
          <rect x="22" y="170" width="168" height="7" rx="3.5" fill="#3b82f6" />
          {/* Course module list */}
          <rect x="270" y="22" width="128" height="40" rx="8" fill="#0f254f" stroke="#60a5fa" strokeOpacity="0.45" />
          <rect x="284" y="36" width="76" height="5" rx="2.5" fill="#93c5fd" />
          <rect x="284" y="47" width="48" height="4" rx="2" fill="#3b82f6" />

          <rect x="270" y="72" width="128" height="40" rx="8" fill="#091833" stroke="#1e3a8a" strokeOpacity="0.5" />
          <rect x="284" y="86" width="84" height="5" rx="2.5" fill="#60a5fa" fillOpacity="0.7" />
          <rect x="284" y="97" width="52" height="4" rx="2" fill="#1e3a8a" />

          <rect x="270" y="122" width="128" height="40" rx="8" fill="#091833" stroke="#1e3a8a" strokeOpacity="0.5" />
          <rect x="284" y="136" width="70" height="5" rx="2.5" fill="#60a5fa" fillOpacity="0.55" />
          <rect x="284" y="147" width="44" height="4" rx="2" fill="#1e3a8a" />

          <rect x="270" y="170" width="128" height="16" rx="4" fill="#1e3a8a" fillOpacity="0.35" />
        </svg>
      );
    case 'edtech':
      return (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${title} educational layout preview`}
          className="h-full w-full rounded-xl object-cover"
        >
          <rect width="420" height="210" rx="12" fill="#061226" />
          {/* Sidebar */}
          <rect x="22" y="22" width="96" height="166" rx="9" fill="#0a1c3c" stroke="#1e3a8a" strokeOpacity="0.55" />
          <rect x="36" y="40" width="60" height="6" rx="3" fill="#60a5fa" />
          <rect x="36" y="60" width="52" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.55" />
          <rect x="36" y="78" width="64" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.4" />
          <rect x="36" y="96" width="46" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.4" />
          <rect x="36" y="114" width="58" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.3" />
          {/* Main learning header */}
          <rect x="132" y="22" width="266" height="72" rx="9" fill="#0d234a" stroke="#2563eb" strokeOpacity="0.5" />
          <rect x="150" y="42" width="132" height="8" rx="4" fill="#93c5fd" />
          <rect x="150" y="60" width="194" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.6" />
          <rect x="150" y="72" width="146" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.4" />
          {/* Dual curriculum cards */}
          <rect x="132" y="108" width="126" height="80" rx="9" fill="#0a1b38" stroke="#1e3a8a" strokeOpacity="0.55" />
          <rect x="148" y="126" width="76" height="6" rx="3" fill="#60a5fa" />
          <rect x="148" y="142" width="92" height="4" rx="2" fill="#3b82f6" fillOpacity="0.5" />
          <rect x="148" y="162" width="46" height="12" rx="4" fill="#2563eb" fillOpacity="0.55" />

          <rect x="272" y="108" width="126" height="80" rx="9" fill="#0a1b38" stroke="#1e3a8a" strokeOpacity="0.55" />
          <rect x="288" y="126" width="68" height="6" rx="3" fill="#60a5fa" />
          <rect x="288" y="142" width="88" height="4" rx="2" fill="#3b82f6" fillOpacity="0.5" />
          <rect x="288" y="162" width="46" height="12" rx="4" fill="#1d4ed8" fillOpacity="0.55" />
        </svg>
      );
    case 'jobs':
      return (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${title} job search interface preview`}
          className="h-full w-full rounded-xl object-cover"
        >
          <rect width="420" height="210" rx="12" fill="#051024" />
          {/* Search filter bar */}
          <rect x="22" y="20" width="376" height="36" rx="9" fill="#0b1f42" stroke="#2563eb" strokeOpacity="0.5" />
          <circle cx="42" cy="38" r="6" stroke="#60a5fa" strokeWidth="1.5" />
          <line x1="46.5" y1="42.5" x2="51" y2="47" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="62" y="34" width="142" height="7" rx="3.5" fill="#60a5fa" fillOpacity="0.55" />
          <rect x="318" y="28" width="68" height="20" rx="6" fill="#2563eb" />
          {/* Job cards */}
          <rect x="22" y="70" width="180" height="118" rx="10" fill="#0a1c3c" stroke="#3b82f6" strokeOpacity="0.4" />
          <rect x="38" y="88" width="104" height="7" rx="3.5" fill="#93c5fd" />
          <rect x="38" y="106" width="138" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.55" />
          <rect x="38" y="120" width="112" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.35" />
          <rect x="38" y="152" width="66" height="18" rx="5" fill="#2563eb" fillOpacity="0.5" />

          <rect x="218" y="70" width="180" height="118" rx="10" fill="#0a1c3c" stroke="#1e3a8a" strokeOpacity="0.55" />
          <rect x="234" y="88" width="116" height="7" rx="3.5" fill="#93c5fd" />
          <rect x="234" y="106" width="132" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.55" />
          <rect x="234" y="120" width="104" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.35" />
          <rect x="234" y="152" width="66" height="18" rx="5" fill="#1d4ed8" fillOpacity="0.5" />
        </svg>
      );
    case 'realestate':
      return (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${title} property architecture preview`}
          className="h-full w-full rounded-xl object-cover"
        >
          <rect width="420" height="210" rx="12" fill="#061226" />
          {/* Architectural elevation silhouettes */}
          <path d="M46 172 V84 L126 46 L206 84 V172 Z" fill="#0c2247" stroke="#3b82f6" strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M206 172 V60 L286 28 L366 60 V172 Z" fill="#091a38" stroke="#60a5fa" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="82" y="102" width="24" height="28" rx="3" fill="#60a5fa" fillOpacity="0.55" />
          <rect x="122" y="102" width="24" height="28" rx="3" fill="#3b82f6" fillOpacity="0.4" />
          <rect x="162" y="102" width="24" height="28" rx="3" fill="#60a5fa" fillOpacity="0.35" />
          <rect x="236" y="78" width="26" height="30" rx="3" fill="#93c5fd" fillOpacity="0.55" />
          <rect x="276" y="78" width="26" height="30" rx="3" fill="#60a5fa" fillOpacity="0.45" />
          <rect x="316" y="78" width="26" height="30" rx="3" fill="#3b82f6" fillOpacity="0.4" />
          <rect x="236" y="122" width="26" height="30" rx="3" fill="#3b82f6" fillOpacity="0.4" />
          <rect x="276" y="122" width="26" height="30" rx="3" fill="#2563eb" fillOpacity="0.5" />
          <line x1="24" y1="172" x2="396" y2="172" stroke="#2563eb" strokeOpacity="0.55" />
        </svg>
      );
  }
}
