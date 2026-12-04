import { useMemo, useState } from 'react';
import { PROJECTS, type PortfolioProject, type ProjectCategory } from '../data/portfolio';
import { filterProjects, getCategoryCounts, PROJECT_CATEGORIES } from '../lib/projectFilter';
import { ProjectCard3D } from './ProjectCard3D';
import { ScrollReveal3D } from './ScrollReveal3D';

interface ProjectsSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const categoryCounts = useMemo(() => getCategoryCounts(PROJECTS), []);
  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory),
    [activeCategory],
  );

  return (
    <section id="projects" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal3D>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-wide text-blue-300">
                Selected Works · Production &amp; Personal Builds
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Featured Projects
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl">
                Hover over any card to explore its 3D depth response, filter by domain, or inspect architecture highlights and live deployments.
              </p>
            </div>

            {/* Interactive Segmented Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/90 bg-[#060f22]/90 p-1 self-start md:self-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {category}{' '}
                    <span className="font-mono opacity-80 tabular-nums">
                      ({categoryCounts[category]})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal3D>

        {/* Responsive 6-column Bento Grid on Desktop: 2 featured cards (3+3) + 3 secondary cards (2+2+2) */}
        <div
          data-testid="projects-grid"
          data-count={visibleProjects.length}
          className="scene-perspective grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          {visibleProjects.map((project, index) => {
            const useFeaturedSpan =
              activeCategory === 'All' && Boolean(project.featured);

            return (
              <ScrollReveal3D
                key={project.id}
                delayMs={index * 60}
                className={
                  useFeaturedSpan
                    ? 'md:col-span-2 lg:col-span-3 flex'
                    : activeCategory === 'All'
                      ? 'lg:col-span-2 flex'
                      : 'md:col-span-1 lg:col-span-3 flex'
                }
              >
                <ProjectCard3D
                  project={project}
                  onInspect={onSelectProject}
                />
              </ScrollReveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
