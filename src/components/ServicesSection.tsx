import {
  ArrowUpRight,
  Bot,
  Clapperboard,
  Globe,
  MessageCircle,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import {
  SERVICES,
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_URL,
  type ServiceItem,
} from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const SERVICE_ICONS: Record<string, typeof Bot> = {
  'ai-automation': Bot,
  'web-development': Globe,
  'app-development': Smartphone,
  'digital-marketing': TrendingUp,
  'video-editing': Clapperboard,
};

function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = SERVICE_ICONS[service.id] ?? Bot;

  return (
    <div className="gsap-reveal-card h-full">
      <TiltCard
        maxTilt={6}
        glowColor="rgba(168, 85, 247, 0.16)"
        className="glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-7"
      >
        <div className="relative z-20">
          <div className="flex items-center justify-between">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-transform duration-200 group-hover:scale-105"
              style={{
                backgroundImage: `linear-gradient(135deg, ${service.accentFrom}24, ${service.accentTo}1f)`,
              }}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-display text-xs font-semibold tracking-widest text-slate-500 tabular-nums">
              {service.index}
            </span>
          </div>

          <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">
            {service.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-400">{service.description}</p>
        </div>

        <div className="relative z-20 mt-7 border-t border-white/[0.07] pt-5">
          {/* Clean unboxed capabilities list */}
          <p className="text-xs leading-relaxed text-slate-300/90">
            {service.capabilities.map((cap, idx) => (
              <span key={cap}>
                {cap}
                {idx < service.capabilities.length - 1 && (
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          <a
            href={buildWhatsAppUrl(service.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
          >
            <span>Discuss {service.title}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </TiltCard>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="gsap-section-header flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              End-to-end systems built to{' '}
              <span className="text-gradient-signature">automate &amp; convert</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            From autonomous AI bots to high-converting web platforms and cinematic ads — every
            engagement is engineered for measurable growth.
          </p>
        </div>

        {/* 6-Card Grid (5 Services + 1 WhatsApp CTA Card) */}
        <div className="perspective-stage mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}

          {/* 6th Card: High-Intent WhatsApp CTA Card */}
          <div className="gsap-reveal-card h-full">
            <TiltCard
              maxTilt={6}
              glowColor="rgba(52, 211, 153, 0.22)"
              className="group relative flex h-full flex-col justify-between rounded-2xl border border-violet-400/30 bg-gradient-to-br from-blue-600/20 via-violet-600/22 to-pink-600/18 p-7 backdrop-blur-xl"
            >
            <div className="relative z-20">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                <MessageCircle className="h-5 w-5" />
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight text-white">
                Have a project?
                <br />
                Chat on WhatsApp
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-200/85">
                Share your goals, automation ideas, or website requirements. I&apos;ll reply
                directly with a clear scope, timeline, and budget estimate.
              </p>
            </div>

            <div className="relative z-20 mt-8">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0a0a0f] transition-all duration-200 hover:bg-slate-100 hover:shadow-[0_12px_32px_rgba(255,255,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Start WhatsApp Chat</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
