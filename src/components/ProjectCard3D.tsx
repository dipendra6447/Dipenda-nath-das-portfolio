import { useState, type PointerEvent } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { computeTiltTransform, NEUTRAL_TILT, type TiltResult } from '../lib/tiltMath';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCard3DProps {
  project: PortfolioProject;
  onInspect: (project: PortfolioProject) => void;
}

export function ProjectCard3D({ project, onInspect }: ProjectCard3DProps) {
  const [tilt, setTilt] = useState<TiltResult>(NEUTRAL_TILT);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(
      computeTiltTransform({
        clientX: event.clientX,
        clientY: event.clientY,
        rect,
        maxTiltDeg: 10,
        scale: 1.02,
        perspectivePx: 1100,
        reducedMotion: prefersReduced,
      }),
    );
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt(NEUTRAL_TILT);
  };

  return (
    <article
      data-testid={`project-card-${project.id}`}
      data-hovered={isHovered ? 'true' : 'false'}
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform: tilt.transform }}
      className="card-3d-surface group relative flex w-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-b from-[#0b1833]/88 to-[#050b18]/95"
    >
      {/* Dynamic pointer-reactive cobalt highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(96, 165, 250, 0.24), transparent 56%)`,
        }}
      />

      {/* Elevated 3D Artwork Frame */}
      <div className="relative p-4 pb-0 depth-layer-1">
        <div className="aspect-[2/1] w-full overflow-hidden rounded-xl border border-blue-500/20 bg-[#040a18] transition-transform duration-300 group-hover:scale-[1.015]">
          <ProjectArtwork type={project.visualType} title={project.title} />
        </div>
      </div>

      {/* Elevated 3D Card Body */}
      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6 depth-layer-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-blue-300/95">
          <span>{project.category}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-400">{project.impact}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white group-hover:text-blue-200 transition-colors">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300/95">
          {project.summary}
        </p>

        {/* Unboxed Tech Metadata (Zero-Pill Rule) */}
        <p className="mt-4 pt-3.5 border-t border-slate-800/80 font-mono text-xs text-slate-400 leading-relaxed">
          {project.tech.join(' · ')}
        </p>

        {/* Interactive Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            aria-label={`Inspect architecture details for ${project.title}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#081327]/90 px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-blue-400/70 hover:bg-blue-950/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Inspect Details</span>
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit live site for ${project.title}`}
            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded px-1"
          >
            <span>Live Site</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
