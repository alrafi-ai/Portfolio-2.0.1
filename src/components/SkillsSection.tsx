import { Code2, Cpu, Film, Server } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, typeof Cpu> = {
  'ai-automation': Cpu,
  development: Code2,
  'video-creative': Film,
  hosting: Server,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="gsap-section-header flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              Tools &amp; Stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production stack across{' '}
              <span className="text-gradient-signature">AI, engineering &amp; media</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Carefully chosen platforms and creative tools used daily to ship reliable client
            systems.
          </p>
        </div>

        {/* 2x2 Grouped Glass Architecture Panels */}
        <div className="perspective-stage mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Cpu;
            return (
              <div
                key={group.id}
                className="gsap-reveal-card glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                          {group.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400">{group.summary}</p>
                      </div>
                    </div>
                    <span className="font-display text-xs font-semibold tracking-widest text-slate-500 tabular-nums">
                      {group.index}
                    </span>
                  </div>

                  {/* Clean Hairline List Rows */}
                  <ul className="mt-6 divide-y divide-white/[0.06]">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="group/row flex items-center justify-between gap-4 py-3.5 first:pt-2 last:pb-0 transition-colors"
                      >
                        <span className="font-display text-sm font-semibold text-slate-100 transition-colors group-hover/row:text-white">
                          {item.name}
                        </span>
                        <span className="text-right text-xs text-slate-400 transition-colors group-hover/row:text-slate-300">
                          {item.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
