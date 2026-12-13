import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Bot, Layers } from 'lucide-react';
import { CONTACT, DEFAULT_WHATSAPP_URL, HERO_STATS } from '../data/portfolioData';

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-34 sm:pb-20 lg:pt-38 lg:pb-24"
    >
      {/* Ambient Mesh + Parallax Blurred Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-subtle-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]" />
        <div
          data-parallax-speed="0.18"
          className="hero-parallax-orb absolute -top-28 left-[-8%] h-[420px] w-[420px] rounded-full bg-blue-600/18 blur-[120px]"
        />
        <div
          data-parallax-speed="0.28"
          className="hero-parallax-orb absolute top-16 right-[-6%] h-[460px] w-[460px] rounded-full bg-violet-600/18 blur-[130px]"
        />
        <div
          data-parallax-speed="0.14"
          className="hero-parallax-orb absolute bottom-0 left-[38%] h-[320px] w-[320px] rounded-full bg-pink-600/12 blur-[120px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative + Primary CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Explicitly requested availability indicator */}
            <div className="hero-stagger inline-flex w-fit items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Available for new projects</span>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-[clamp(2.45rem,4.7vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              I build <span className="text-gradient-signature">AI systems</span> &amp; digital
              experiences
            </h1>

            <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              I&apos;m <strong className="font-semibold text-white">{CONTACT.fullName}</strong> — an
              AI automation builder, full-stack web &amp; app developer, and digital strategist
              helping ambitious businesses automate operations and launch standout products.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(168,85,247,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_-8px_rgba(168,85,247,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </span>
                <span>Book on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right Column: Framed Portrait with Floating Badges & Name Tag */}
          <div className="hero-portrait-wrap relative flex items-center justify-center lg:col-span-5">
            <div className="relative w-full max-w-[430px] lg:h-full lg:max-w-none">
              {/* Subtle glow behind portrait frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-blue-500/20 via-violet-500/18 to-pink-500/20 opacity-75 blur-2xl"
              />

              {/* Main Portrait Container */}
              <div className="glass-panel relative aspect-[4/4.6] w-full overflow-hidden rounded-[24px] p-2 lg:h-full lg:min-h-[450px] lg:aspect-auto">
                <div className="relative h-full w-full overflow-hidden rounded-[17px] bg-[#12121e]">
                  {!portraitFailed ? (
                    <img
                      src={CONTACT.profileImage}
                      alt={`${CONTACT.fullName} — AI Systems & Full-Stack Developer`}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-[50%_14%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161626] to-[#0c0c14] p-8 text-center">
                      <span className="font-display text-5xl font-bold text-gradient-signature">
                        {CONTACT.brandShort}
                      </span>
                      <p className="mt-3 text-sm text-slate-400">{CONTACT.fullName}</p>
                    </div>
                  )}

                  {/* Measured contrast scrim for bottom name tag */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090910]/95 via-[#090910]/55 to-transparent"
                  />

                  {/* Name Tag Overlay */}
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/12 bg-[#0d0d17]/78 px-4 py-3 backdrop-blur-md">
                    <p className="font-display text-base font-semibold tracking-tight text-white">
                      {CONTACT.fullName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      AI Automation · Web &amp; App Engineering
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: AI Automation */}
              <div
                data-float="slow"
                className="hero-float-badge glass-panel absolute -left-3 top-8 z-20 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:flex lg:-left-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/18 text-blue-300">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-white">AI Automation</p>
                  <p className="text-[11px] text-slate-400">n8n · WhatsApp Bots</p>
                </div>
              </div>

              {/* Floating Badge 2: Web & Apps */}
              <div
                data-float="reverse"
                className="hero-float-badge glass-panel absolute -right-3 bottom-24 z-20 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:flex lg:-right-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-white">Web &amp; Apps</p>
                  <p className="text-[11px] text-slate-400">Custom · Flutter · UI</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Stats Row Below Split */}
        <div className="hero-stagger mt-12 grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101019]/75 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-6 py-5 sm:px-8 sm:py-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-slate-200">{stat.label}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon Divider */}
      <div className="relative z-10 mt-16 border-y border-white/[0.06] bg-white/[0.015] py-3.5 overflow-hidden">
        <div className="animate-marquee select-none text-xs font-medium tracking-[0.2em] text-slate-500 uppercase">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex shrink-0 items-center gap-8 pr-8">
              <span>AI Automation</span>
              <span aria-hidden="true" className="text-violet-400/60">
                ·
              </span>
              <span>WhatsApp &amp; Messenger Bots</span>
              <span aria-hidden="true" className="text-violet-400/60">
                ·
              </span>
              <span>Custom Web Platforms</span>
              <span aria-hidden="true" className="text-violet-400/60">
                ·
              </span>
              <span>Flutter &amp; React Native Apps</span>
              <span aria-hidden="true" className="text-violet-400/60">
                ·
              </span>
              <span>SEO &amp; Paid Growth</span>
              <span aria-hidden="true" className="text-violet-400/60">
                ·
              </span>
              <span>Cinematic Video Editing</span>
              <span aria-hidden="true" className="text-violet-400/60">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
