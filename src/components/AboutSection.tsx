import { ArrowUpRight } from 'lucide-react';
import { ABOUT_PILLARS, CONTACT, DEFAULT_WHATSAPP_URL } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="gsap-section-header lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Passionate builder at the intersection of{' '}
              <span className="text-gradient-signature">AI, code &amp; growth</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300/90 sm:text-base">
              I&apos;m <strong className="font-medium text-white">{CONTACT.fullName}</strong> — a
              relentless learner, technology enthusiast, and digital entrepreneur focused on turning
              complex workflows into clean, automated business systems.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              Whether architecting an n8n lead-generation pipeline, crafting a fast corporate
              website, scaling campaigns through Meta &amp; Google Ads, or editing high-retention
              brand videos, I care deeply about speed, polish, and measurable outcomes.
            </p>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-violet-300"
              >
                <span>Start a direct conversation on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 text-violet-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right 4 Pillars Grid */}
          <div className="perspective-stage grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="gsap-reveal-card glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold tracking-widest text-violet-400 tabular-nums">
                      {pillar.index}
                    </span>
                    <span className="text-xs text-slate-400">{pillar.subtitle}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-full bg-gradient-to-r from-white/10 via-violet-400/25 to-transparent"
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
