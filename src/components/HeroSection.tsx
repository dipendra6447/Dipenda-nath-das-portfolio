import { useState, type PointerEvent } from 'react';
import { ArrowDownRight, FileText, Github } from 'lucide-react';
import { METRICS, PROFILE, RESUME_PDF_URL } from '../data/portfolio';
import { computeTiltTransform, NEUTRAL_TILT, type TiltResult } from '../lib/tiltMath';

const MARQUEE_ITEMS = [
  'React.js',
  'Next.js SSR & SSG',
  'TypeScript',
  'Node.js',
  'Fintech Analytics',
  'EdTech LMS',
  'Core Web Vitals',
  'Responsive UI Architecture',
];

export function HeroSection() {
  const [tilt, setTilt] = useState<TiltResult>(NEUTRAL_TILT);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(
      computeTiltTransform({
        clientX: event.clientX,
        clientY: event.clientY,
        rect,
        maxTiltDeg: 9,
        scale: 1.015,
        perspectivePx: 1150,
        reducedMotion: prefersReduced,
      }),
    );
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt(NEUTRAL_TILT);
  };

  return (
    <section id="top" className="relative pt-14 sm:pt-20 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium tracking-wide text-blue-300/95 mb-4">
              <span className="whitespace-nowrap">{PROFILE.role}</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300 whitespace-nowrap">{PROFILE.location}</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-white leading-[1.08] max-w-2xl">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 text-base sm:text-[1.05rem] leading-relaxed text-slate-300 max-w-xl">
              {PROFILE.summary}
            </p>

            <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-slate-400 max-w-xl">
              {PROFILE.coreStack.join(' · ')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03060d]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700/80 bg-[#071124]/80 px-5 py-3 text-sm font-medium text-slate-100 hover:border-blue-400/60 hover:bg-blue-950/50 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right 3D Spatial Architecture Showcase */}
          <div className="lg:col-span-5 scene-perspective flex items-stretch">
            <div
              onPointerEnter={() => setIsHovered(true)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              data-testid="hero-3d-stage"
              style={{ transform: tilt.transform }}
              className="card-3d-surface relative w-full rounded-2xl border border-blue-500/25 bg-gradient-to-br from-[#0b1b3a]/90 via-[#071228]/92 to-[#030712]/95 p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
            >
              {/* Pointer-tracking blue specular sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: isHovered ? 1 : 0.35,
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(96, 165, 250, 0.24), transparent 58%)`,
                }}
              />

              {/* Subtle 3D grid overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(96,165,250,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.22) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              <div className="relative z-10 depth-layer-1">
                <p className="font-mono text-xs text-blue-300/90 tracking-wide">
                  Kredent InfoEdge · May 2018 – Present
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-white">
                  Production Platform Footprint
                </h2>
                <p className="mt-1.5 text-sm text-slate-300/90">
                  Interactive frontend systems spanning real-time NSE/BSE analytics and high-scale EdTech learning.
                </p>
              </div>

              <div className="relative z-10 mt-6 space-y-3 depth-layer-2">
                <div className="rounded-xl border border-slate-700/60 bg-[#040a18]/80 px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-white">StockEdge Web</span>
                    <span className="font-mono text-xs text-blue-300 tabular-nums">NSE · BSE</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Stock screeners, FII/DII activity, IPO listings, AI chart patterns &amp; sector rotation
                  </p>
                </div>

                <div className="rounded-xl border border-slate-700/60 bg-[#040a18]/80 px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-white">Elearnmarkets LMS</span>
                    <span className="font-mono text-xs text-blue-300 tabular-nums">3M+ Users</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    150+ certified market courses across 7 languages, video players &amp; learner dashboards
                  </p>
                </div>

                <div className="rounded-xl border border-blue-500/30 bg-blue-950/35 px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-white">Performance Architecture</span>
                    <span className="font-mono text-xs text-sky-300 tabular-nums">+70% Speed</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Next.js SSR/SSG, route code splitting, React.lazy(), LCP tuning &amp; memoization
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Hero Split */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border-y border-slate-800/80 py-7">
          {METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-blue-300">{metric.label}</div>
              <p className="text-xs leading-relaxed text-slate-400">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-10 overflow-hidden border-b border-slate-800/50 py-3.5 bg-[#040916]/60"
      >
        <div className="flex w-max animate-marquee items-center gap-8 text-xs font-medium tracking-wide text-slate-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-blue-500/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
