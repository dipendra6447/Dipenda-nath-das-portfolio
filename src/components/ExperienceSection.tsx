import { useState } from 'react';
import { EXPERIENCE } from '../data/portfolio';
import { ScrollReveal3D } from './ScrollReveal3D';

export function ExperienceSection() {
  const [activePillarId, setActivePillarId] = useState(EXPERIENCE.pillars[0].id);

  const activePillar =
    EXPERIENCE.pillars.find((pillar) => pillar.id === activePillarId) ??
    EXPERIENCE.pillars[0];

  return (
    <section id="experience" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal3D>
          <div className="mb-10">
            <p className="text-xs font-medium tracking-wide text-blue-300">
              Career Trajectory · Fintech &amp; EdTech Scale
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Professional Experience
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0a1732]/85 to-[#050b18]/92 p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-3 pb-6 border-b border-slate-800/80">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {EXPERIENCE.role}
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium text-blue-300">
                  {EXPERIENCE.company}
                </p>
              </div>
              <div className="font-mono text-xs sm:text-sm text-slate-300 tabular-nums">
                <span>{EXPERIENCE.period}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-400">{EXPERIENCE.location}</span>
              </div>
            </div>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-300 max-w-4xl">
              {EXPERIENCE.overview}
            </p>

            {/* Interactive Pillar Tabs */}
            <div
              role="tablist"
              aria-label="Experience focus areas"
              className="mt-7 flex flex-wrap gap-2"
            >
              {EXPERIENCE.pillars.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    id={`tab-${pillar.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${pillar.id}`}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-800 bg-[#050c1b]/80 text-slate-300 hover:border-blue-500/50 hover:text-white'
                    }`}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Panel */}
            <div
              role="tabpanel"
              id={`panel-${activePillar.id}`}
              aria-labelledby={`tab-${activePillar.id}`}
              className="mt-7 pt-6 border-t border-slate-800/70"
            >
              <h4 className="font-display text-lg sm:text-xl font-semibold text-white">
                {activePillar.headline}
              </h4>

              <ul className="mt-4 space-y-3.5 text-sm sm:text-[0.95rem] leading-relaxed text-slate-300">
                {activePillar.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal3D>
      </div>
    </section>
  );
}
