import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02040a]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-blue-500/35 bg-gradient-to-b from-[#0b1a36] to-[#050a16] p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-300">
              <span>{project.category}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">{project.subtitle}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl sm:text-[1.7rem] font-semibold text-white tracking-tight"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 text-slate-300 hover:border-blue-400/70 hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 aspect-[21/9] w-full overflow-hidden rounded-xl border border-blue-500/20 bg-[#040a18]">
          <ProjectArtwork type={project.visualType} title={project.title} />
        </div>

        <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-slate-200">
          {project.summary}
        </p>

        <div className="mt-5">
          <h4 className="font-display text-sm font-semibold text-blue-300">
            Architecture &amp; Delivery Notes
          </h4>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300 list-disc pl-5">
            {project.architectureNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400">Technology Stack</p>
            <p className="mt-1 font-mono text-xs text-slate-200">{project.tech.join(' · ')}</p>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span>Open Live Site</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
