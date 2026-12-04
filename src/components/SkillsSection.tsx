import { EDUCATION, SKILL_GROUPS, VALUE_PILLARS } from '../data/portfolio';
import { ScrollReveal3D } from './ScrollReveal3D';

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal3D>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-wide text-blue-300">
                Core Capabilities &amp; Stack
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Technical Skills
              </h2>
            </div>

            <div className="text-sm text-slate-300 md:text-right">
              <div className="font-semibold text-white">{EDUCATION.degree}</div>
              <div className="text-xs text-slate-400 mt-0.5 font-mono tabular-nums">
                {EDUCATION.institution} · {EDUCATION.period}
              </div>
            </div>
          </div>
        </ScrollReveal3D>

        {/* 4-Column Skills Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <ScrollReveal3D key={group.id} delayMs={idx * 55}>
              <div className="h-full rounded-2xl border border-slate-800/90 bg-[#081329]/80 p-6 transition-colors duration-200 hover:border-blue-500/45">
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {group.summary}
                </p>
                <p className="mt-4 pt-4 border-t border-slate-800/80 font-mono text-xs leading-7 text-blue-100/90">
                  {group.items.join(' · ')}
                </p>
              </div>
            </ScrollReveal3D>
          ))}
        </div>

        {/* What I Bring — Editorial Numbered Pillars */}
        <ScrollReveal3D delayMs={100}>
          <div className="mt-16 pt-12 border-t border-slate-800/80">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              What I Bring to a Product Team
            </h3>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {VALUE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-slate-800/80 bg-[#060f21]/75 p-6 transition-colors duration-200 hover:border-blue-500/40"
                >
                  <span className="font-mono text-xs font-medium text-blue-400 tabular-nums">
                    {pillar.index}.
                  </span>
                  <h4 className="mt-2 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal3D>
      </div>
    </section>
  );
}
