import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileCode2,
  FolderArchive,
  Monitor,
  Smartphone,
} from 'lucide-react';
import {
  DOWNLOADS,
  DOWNLOAD_CATEGORIES,
  normalizeDirectDownloadUrl,
  type DownloadCategory,
  type DownloadItem,
} from '../data/downloadsData';
import { buildWhatsAppUrl } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const CATEGORY_ICONS: Record<Exclude<DownloadCategory, 'All'>, typeof Monitor> = {
  exe: Monitor,
  apk: Smartphone,
  source: FileCode2,
};

export function DownloadsSection() {
  const [activeCategory, setActiveCategory] = useState<DownloadCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? DOWNLOADS
      : DOWNLOADS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#download-')) {
      const targetId = hash.replace('#download-', '');
      setHighlightedId(targetId);
      const section = document.getElementById('downloads');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      const timer = window.setTimeout(() => setHighlightedId(null), 4000);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handleCopyShareLink = async (item: DownloadItem) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#download-${item.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="downloads" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Category Tabs */}
        <div className="gsap-section-header flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              Apps &amp; Software Releases
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              One-click <span className="text-gradient-signature">software downloads</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Download my desktop software, mobile apps, and releases directly with a single click.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter downloadable software by file type"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#101019]/90 p-1"
          >
            {DOWNLOAD_CATEGORIES.map((tab) => {
              const selected = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.value)}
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

        {/* Releases Grid */}
        {visibleItems.length > 0 ? (
          <div
            className={`perspective-stage mt-12 grid grid-cols-1 gap-6 ${
              visibleItems.length > 1 ? 'md:grid-cols-2' : ''
            }`}
          >
            {visibleItems.map((item) => {
              const Icon = CATEGORY_ICONS[item.category] ?? FolderArchive;
              const isCopied = copiedId === item.id;
              const isHighlighted = highlightedId === item.id;
              const resolvedUrl = normalizeDirectDownloadUrl(item.downloadUrl);

              return (
                <div key={item.id} id={`download-${item.id}`} className="h-full">
                  <TiltCard
                    maxTilt={3.5}
                    glowColor="rgba(168, 85, 247, 0.16)"
                    className={`glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-7 sm:p-9 ${
                      isHighlighted ? 'ring-2 ring-violet-400/80' : ''
                    }`}
                  >
                    <div className="relative z-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                      {/* Left Software Details */}
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-4">
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-pink-500/20 text-violet-200">
                            <Icon className="h-6 w-6" />
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                              <span className="font-semibold text-violet-300">
                                {item.fileExtension}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.platform}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.version}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.updatedAt}</span>
                            </div>
                            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                              {item.title}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                          {item.description}
                        </p>

                        <p className="mt-4 text-xs text-slate-400">
                          {item.highlights.map((hl, idx) => (
                            <span key={hl}>
                              {hl}
                              {idx < item.highlights.length - 1 && (
                                <span aria-hidden="true" className="mx-1.5 text-slate-600">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </p>
                      </div>

                      {/* Right Action Cluster */}
                      <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-col lg:items-stretch">
                        <a
                          href={resolvedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_34px_-10px_rgba(168,85,247,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(168,85,247,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download Now</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCopyShareLink(item)}
                          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Link Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-slate-400" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="glass-panel mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl p-8 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-base font-semibold text-white">
                New releases coming soon in this category
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Need a custom Android app, Windows software, or source code built for your business?
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Hi AL Rafi! I'd like to request a custom app, software, or source code build."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-violet-400/50 hover:bg-white/[0.1]"
            >
              <span>Request on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
