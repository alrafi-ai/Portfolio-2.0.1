import { useState } from 'react';
import { Globe, ShoppingBag, ShieldCheck, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Renders either the verified real client screenshot (cleanly framed) or a
 * purpose-built high-craft editorial website preview for projects without
 * uploaded screenshots (WEDO Bangladesh & China Accessories KiK).
 */
export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0e0e16] ${className}`}>
        <img
          src={project.image}
          alt={`${project.title} — ${project.categoryLabel} live website preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.18] ${
            project.imageClassName ?? 'object-cover object-top'
          }`}
        />
        {/* Subtle bottom scrim to blend cleanly into dark card footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0d16]/85 via-[#0d0d16]/25 to-transparent"
        />
      </div>
    );
  }

  if (project.mockType === 'wedo') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071f1d] via-[#0b1724] to-[#0a0d18] p-5 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-6 h-36 w-36 rounded-full bg-sky-500/15 blur-3xl"
        />

        {/* Mini browser bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[11px] font-medium tracking-wide text-emerald-200/80">
            wedobd.net
          </span>
          <Globe className="h-3.5 w-3.5 text-emerald-300/70" />
        </div>

        {/* Simulated hero preview */}
        <div className="relative z-10 my-auto py-3">
          <p className="text-[11px] font-medium tracking-wider text-emerald-300/90">
            WEDO BANGLADESH · COMMUNITY IMPACT
          </p>
          <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
            Empowering Communities Through Sustainable Initiatives
          </p>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2">
              <div className="text-xs font-semibold text-white tabular-nums">Programs</div>
              <div className="text-[10px] text-slate-400">Education & Aid</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2">
              <div className="text-xs font-semibold text-white tabular-nums">Outreach</div>
              <div className="text-[10px] text-slate-400">Nationwide</div>
            </div>
            <div className="rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-2">
              <div className="text-xs font-semibold text-emerald-200">Join Us</div>
              <div className="text-[10px] text-emerald-200/70">Volunteer</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Verified Organization Portal
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
        </div>
      </div>
    );
  }

  if (project.mockType === 'cakik') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141129] via-[#101528] to-[#0a0b14] p-5 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-indigo-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-8 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-3xl"
        />

        {/* Mini browser bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[11px] font-medium tracking-wide text-indigo-200/80">
            cakikbd.com
          </span>
          <ShoppingBag className="h-3.5 w-3.5 text-indigo-300/80" />
        </div>

        {/* Simulated storefront hero */}
        <div className="relative z-10 my-auto py-3">
          <p className="text-[11px] font-medium tracking-wider text-indigo-300/90">
            CHINA ACCESSORIES KIK · DIRECT STOREFRONT
          </p>
          <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
            Curated Tech & Everyday Accessories
          </p>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-6 rounded bg-gradient-to-r from-blue-500/25 to-violet-500/25" />
              <div className="mt-1.5 text-[10px] font-medium text-slate-200">Audio Gear</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-6 rounded bg-gradient-to-r from-violet-500/25 to-pink-500/25" />
              <div className="mt-1.5 text-[10px] font-medium text-slate-200">Fast Charge</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-6 rounded bg-gradient-to-r from-sky-500/25 to-indigo-500/25" />
              <div className="mt-1.5 text-[10px] font-medium text-slate-200">Smart Watch</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400">
          <span>Fast Checkout · Nationwide Delivery</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
        </div>
      </div>
    );
  }

  // Fallback for any failed image load
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141422] to-[#0a0a0f] p-6 text-center ${className}`}
    >
      <Globe className="h-8 w-8 text-violet-400/80" />
      <p className="mt-3 font-display text-base font-semibold text-white">{project.title}</p>
      <p className="mt-1 text-xs text-slate-400">{project.domain}</p>
    </div>
  );
}
