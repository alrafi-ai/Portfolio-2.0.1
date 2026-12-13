import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, DEFAULT_WHATSAPP_URL } from '../data/portfolioData';

interface ContactCardData {
  id: string;
  label: string;
  value: string;
  helper: string;
  href: string;
  external?: boolean;
  icon: typeof Mail;
}

const CONTACT_CARDS: ContactCardData[] = [
  {
    id: 'email',
    label: 'Email',
    value: CONTACT.email,
    helper: 'Best for detailed project briefs',
    href: `mailto:${CONTACT.email}`,
    icon: Mail,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: CONTACT.whatsappExact,
    helper: 'Fastest direct reply · 24/7',
    href: DEFAULT_WHATSAPP_URL,
    external: true,
    icon: MessageCircle,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: CONTACT.phone,
    helper: 'Direct voice inquiries',
    href: `tel:${CONTACT.phone}`,
    icon: Phone,
  },
];

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Primary CTA Glass Stage */}
        <div className="gsap-reveal-card relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-br from-[#131325]/92 via-[#0f0f1a]/92 to-[#161024]/92 px-6 py-14 text-center backdrop-blur-xl sm:px-12 sm:py-18">
          {/* Ambient internal mesh glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-violet-500/25 to-pink-500/20 blur-[90px]"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">
              Start a Project
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s build your{' '}
              <span className="text-gradient-signature">next system</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
              Ready to automate lead generation, launch a standout web or mobile platform, or scale
              your brand with marketing and video? Let&apos;s map out the fastest path from idea to
              launch.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(168,85,247,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_-8px_rgba(168,85,247,0.72)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </span>
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Mail className="h-4 w-4 text-slate-300" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Contact Cards: Email, WhatsApp, Phone */}
        <div className="perspective-stage mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;
            const isCopied = copiedId === card.id;
            return (
              <div
                key={card.id}
                className="gsap-reveal-card glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                    <Icon className="h-4.5 w-4.5" />
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopy(card.id, card.value)}
                    aria-label={`Copy ${card.label}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-slate-400">{card.label}</p>
                  <a
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="mt-1 inline-flex items-center gap-1.5 font-display text-base font-semibold text-white transition-colors hover:text-violet-300 break-all sm:text-[17px]"
                  >
                    <span>{card.value}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" />
                  </a>
                  <p className="mt-1.5 text-xs text-slate-400">{card.helper}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
