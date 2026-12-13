import { useEffect, useState } from 'react';
import { ArrowUpRight, Eye, X, ExternalLink } from 'lucide-react';
import {
  PROJECTS,
  buildWhatsAppUrl,
  type ProjectFilter,
  type ProjectItem,
} from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { ProjectVisual } from './ProjectVisual';

const FILTERS: { label: string; value: ProjectFilter }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Business', value: 'Business' },
  { label: 'E-Commerce', value: 'E-Commerce' },
  { label: 'Organization & EdTech', value: 'Organization' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  return (
    <section id="projects" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Interactive Filter Tabs */}
        <div className="gsap-section-header flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live websites &amp; <span className="text-gradient-signature">client systems</span>
            </h2>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#101019]/90 p-1"
          >
            {FILTERS.map((tab) => {
              const selected = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    selected
                      ? 'bg-white text-[#0a0a0f] shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="perspective-stage mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <div key={project.id} className="gsap-reveal-card h-full">
              <TiltCard
                maxTilt={5.5}
                glowColor="rgba(96, 165, 250, 0.16)"
                className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl"
              >
                {/* Project Preview Media + Hover Overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07]">
                  <ProjectVisual project={project} />

                  {/* Interactive Hover Overlay */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center gap-2.5 bg-[#090910]/72 opacity-0 backdrop-blur-[4px] transition-opacity duration-250 group-hover:opacity-100 group-focus-within:opacity-100">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#0a0a0f] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/25 bg-[#12121f]/90 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-[#19192b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>

                {/* Project Metadata & Narrative */}
                <div className="relative z-20 flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-medium text-violet-300">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Unboxed Tech Tags + Direct Visit Link */}
                  <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <p className="text-xs text-slate-400">
                      {project.tech.map((tag, idx) => (
                        <span key={tag}>
                          {tag}
                          {idx < project.tech.length - 1 && (
                            <span aria-hidden="true" className="mx-1.5 text-slate-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
                      >
                        <span>{project.domain}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-violet-400" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06060b]/88 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#10101a]"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs text-violet-300">
                  {previewProject.categoryLabel} · {previewProject.location} ·{' '}
                  <span className="tabular-nums">{previewProject.year}</span>
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-0.5 font-display text-xl font-bold text-white"
                >
                  {previewProject.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setPreviewProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview Visual */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0a0a12]">
              <ProjectVisual project={previewProject} />
            </div>

            {/* Modal Footer Info + CTAs */}
            <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="max-w-xl">
                <p className="text-sm leading-relaxed text-slate-300">
                  {previewProject.description}
                </p>
                <p className="mt-2.5 text-xs text-slate-400">
                  {previewProject.tech.join(' · ')}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hi AL Rafi! I saw ${previewProject.title} in your portfolio and would like to build something similar.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-violet-400/50 hover:bg-white/[0.1]"
                >
                  <span>Build Similar</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0a0a0f] transition-colors hover:bg-slate-100"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
