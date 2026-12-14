import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  FileCode2,
  FolderArchive,
  Link2,
  Monitor,
  Plus,
  Smartphone,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_DOWNLOADS,
  DOWNLOAD_CATEGORIES,
  normalizeDirectDownloadUrl,
  triggerDirectDownload,
  type DownloadCategory,
  type DownloadItem,
} from '../data/downloadsData';
import { TiltCard } from './TiltCard';

const STORAGE_KEY = 'alrafi_custom_downloads_v1';

const CATEGORY_ICONS: Record<Exclude<DownloadCategory, 'All'>, typeof Monitor> = {
  exe: Monitor,
  apk: Smartphone,
  source: FileCode2,
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function inferExtension(fileName: string, category: Exclude<DownloadCategory, 'All'>): string {
  const parts = fileName.split('.');
  if (parts.length > 1) {
    return `.${parts[parts.length - 1].toUpperCase()}`;
  }
  if (category === 'exe') return '.EXE';
  if (category === 'apk') return '.APK';
  return '.ZIP';
}

export function DownloadsSection() {
  const [activeCategory, setActiveCategory] = useState<DownloadCategory>('All');
  const [customItems, setCustomItems] = useState<DownloadItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as DownloadItem[];
      // Drop expired blob URLs from previous sessions
      return Array.isArray(parsed)
        ? parsed.filter((item) => item && !item.downloadUrl.startsWith('blob:'))
        : [];
    } catch {
      return [];
    }
  });
  const [sessionBlobItems, setSessionBlobItems] = useState<DownloadItem[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  // Add / Share Release Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<DownloadCategory, 'All'>>('exe');
  const [version, setVersion] = useState('v1.0.0');
  const [fileSize, setFileSize] = useState('');
  const [platform, setPlatform] = useState('Windows 10 / 11');
  const [description, setDescription] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [formError, setFormError] = useState('');
  const [copiedConfigId, setCopiedConfigId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const allItems: DownloadItem[] = [...sessionBlobItems, ...customItems, ...DEFAULT_DOWNLOADS];
  const visibleItems =
    activeCategory === 'All'
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  // Persist URL-backed custom items in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customItems));
    } catch {
      // Storage unavailable
    }
  }, [customItems]);

  // Support direct share hashes like #download-ai-lead-desktop-suite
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

  // Close modal on Escape
  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleCategoryChange = (next: Exclude<DownloadCategory, 'All'>) => {
    setCategory(next);
    if (next === 'exe') setPlatform('Windows 10 / 11 (64-bit)');
    if (next === 'apk') setPlatform('Android 8.0+');
    if (next === 'source') setPlatform('Full Source Code');
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPickedFile(file);
    setFileName(file.name);
    setFileSize(formatBytes(file.size));
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '));
    }
    const lower = file.name.toLowerCase();
    if (lower.endsWith('.exe') || lower.endsWith('.msi')) {
      handleCategoryChange('exe');
    } else if (lower.endsWith('.apk') || lower.endsWith('.aab')) {
      handleCategoryChange('apk');
    } else {
      handleCategoryChange('source');
    }
    setFormError('');
  };

  const handleInstantDownload = async (item: DownloadItem) => {
    setDownloadingId(item.id);
    await triggerDirectDownload(item);
    window.setTimeout(() => {
      setDownloadingId((prev) => (prev === item.id ? null : prev));
    }, 1500);
  };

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

  const handleCopyConfigSnippet = async (item: DownloadItem) => {
    const cleanEntry = {
      id: item.id,
      title: item.title,
      category: item.category,
      fileExtension: item.fileExtension,
      fileName: item.fileName,
      version: item.version,
      fileSize: item.fileSize,
      platform: item.platform,
      description: item.description,
      highlights: item.highlights,
      downloadUrl: item.downloadUrl.startsWith('blob:')
        ? `/downloads/${item.fileName}`
        : item.downloadUrl,
      updatedAt: item.updatedAt,
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(cleanEntry, null, 2));
      setCopiedConfigId(item.id);
      window.setTimeout(() => {
        setCopiedConfigId((prev) => (prev === item.id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDeleteCustom = (id: string) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
    setSessionBlobItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found?.downloadUrl.startsWith('blob:')) {
        URL.revokeObjectURL(found.downloadUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedUrl = normalizeDirectDownloadUrl(downloadUrl);

    if (!trimmedTitle) {
      setFormError('Please enter a name for your app, software, or source code.');
      return;
    }

    if (!pickedFile && !trimmedUrl) {
      setFormError('Paste a direct download URL (Google Drive, GitHub, Dropbox) or select a file.');
      return;
    }

    const slug = `${trimmedTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now().toString(36)}`;

    const resolvedFileName =
      fileName.trim() ||
      pickedFile?.name ||
      `${trimmedTitle.replace(/\s+/g, '-')}${
        category === 'exe' ? '.exe' : category === 'apk' ? '.apk' : '.zip'
      }`;

    const finalUrl = pickedFile ? URL.createObjectURL(pickedFile) : trimmedUrl;

    const newItem: DownloadItem = {
      id: slug,
      title: trimmedTitle,
      category,
      fileExtension: inferExtension(resolvedFileName, category),
      fileName: resolvedFileName,
      version: version.trim() || 'v1.0.0',
      fileSize: fileSize.trim() || 'Direct Download',
      platform: platform.trim() || (category === 'exe' ? 'Windows' : category === 'apk' ? 'Android' : 'Source Code'),
      description:
        description.trim() ||
        'Direct release shared by AL Rafi. Click download to save immediately.',
      highlights: [
        category === 'exe'
          ? 'Windows Executable'
          : category === 'apk'
          ? 'Android Package'
          : 'Source Files',
        '1-Click Direct Download',
      ],
      downloadUrl: finalUrl,
      updatedAt: String(new Date().getFullYear()),
      isCustom: true,
    };

    if (pickedFile) {
      setSessionBlobItems((prev) => [newItem, ...prev]);
    } else {
      setCustomItems((prev) => [newItem, ...prev]);
    }

    setActiveCategory('All');
    setTitle('');
    setVersion('v1.0.0');
    setFileSize('');
    setDescription('');
    setDownloadUrl('');
    setFileName('');
    setPickedFile(null);
    setFormError('');
    setModalOpen(false);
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
              One-click <span className="text-gradient-signature">downloads &amp; source code</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Download my Windows software (.exe), Android apps (.apk), and open source code
              directly — click any release and the download starts immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Segmented Controls */}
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
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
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

            {/* Add / Share New File Button */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-violet-400/35 bg-violet-500/12 px-4 py-2.5 text-xs font-semibold text-violet-200 transition-colors hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Share File</span>
            </button>
          </div>
        </div>

        {/* Downloads Grid */}
        <div className="perspective-stage mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleItems.map((item) => {
            const Icon = CATEGORY_ICONS[item.category] ?? FolderArchive;
            const isDownloading = downloadingId === item.id;
            const isCopied = copiedId === item.id;
            const isHighlighted = highlightedId === item.id;

            return (
              <div key={item.id} id={`download-${item.id}`} className="h-full">
                <TiltCard
                  maxTilt={4.5}
                  glowColor="rgba(168, 85, 247, 0.16)"
                  className={`glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                    isHighlighted ? 'ring-2 ring-violet-400/80' : ''
                  }`}
                >
                  <div className="relative z-20">
                    {/* Top Meta Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/15 via-violet-500/15 to-pink-500/15 text-violet-200">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                            <span className="font-semibold text-violet-300">
                              {item.fileExtension}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.platform}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.version}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.fileSize}</span>
                          </div>
                          <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-white">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-rose-400/40 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>

                    {/* Clean Unboxed File Metadata */}
                    <p className="mt-4 text-xs text-slate-300/85">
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

                  {/* Action Footer */}
                  <div className="relative z-20 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* One-Click Instant Download CTA */}
                      <button
                        type="button"
                        onClick={() => handleInstantDownload(item)}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_-10px_rgba(168,85,247,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(168,85,247,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                      >
                        {isDownloading ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-200" />
                            <span>Download Started</span>
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            <span>Download {item.fileExtension}</span>
                          </>
                        )}
                      </button>

                      {/* Copy Direct Share Link */}
                      <button
                        type="button"
                        onClick={() => handleCopyShareLink(item)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Link Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-slate-400" />
                            <span>Share Link</span>
                          </>
                        )}
                      </button>

                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleCopyConfigSnippet(item)}
                          title="Copy JSON entry to add permanently in src/data/downloadsData.ts"
                          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                        >
                          {copiedConfigId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">JSON Copied</span>
                            </>
                          ) : (
                            <>
                              <Code2 className="h-3.5 w-3.5 text-slate-400" />
                              <span>Copy JSON</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <span className="truncate max-w-[200px] text-[11px] text-slate-500">
                      {item.fileName}
                    </span>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>

        {visibleItems.length === 0 && (
          <div className="glass-panel mt-8 rounded-2xl p-10 text-center">
            <p className="font-display text-base font-semibold text-white">
              No files in this category yet
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Click &ldquo;Share File&rdquo; above to add a Windows .exe, Android .apk, or source
              code package.
            </p>
          </div>
        )}
      </div>

      {/* Add / Share File Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-release-title"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06060b]/88 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#10101b] p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-violet-400 uppercase">
                  Release Publisher
                </p>
                <h3
                  id="share-release-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  Share App, Software or Source Code
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close release modal"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-5 space-y-4">
              {/* File Type Selector */}
              <div>
                <label className="block text-xs font-medium text-slate-300">File Category</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(
                    [
                      { value: 'exe', label: 'Windows (.exe)', icon: Monitor },
                      { value: 'apk', label: 'Android (.apk)', icon: Smartphone },
                      { value: 'source', label: 'Source Code', icon: FileCode2 },
                    ] as const
                  ).map((opt) => {
                    const OptIcon = opt.icon;
                    const active = category === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleCategoryChange(opt.value)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-violet-400/70 bg-violet-500/20 text-white'
                            : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                        }`}
                      >
                        <OptIcon className="h-3.5 w-3.5" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Download Link OR Local File Picker */}
              <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                <label
                  htmlFor="release-url"
                  className="flex items-center gap-1.5 text-xs font-semibold text-white"
                >
                  <Link2 className="h-3.5 w-3.5 text-violet-400" />
                  <span>Direct Download Link (Recommended for permanent sharing)</span>
                </label>
                <input
                  id="release-url"
                  type="text"
                  value={downloadUrl}
                  onChange={(e) => {
                    setDownloadUrl(e.target.value);
                    if (e.target.value) setPickedFile(null);
                  }}
                  placeholder="Paste GitHub Release, Google Drive, Dropbox, or /downloads/file.exe"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0a0a12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
                <p className="mt-1.5 text-[11px] text-slate-400">
                  Google Drive &amp; Dropbox share links are automatically converted so 1 click
                  starts downloading immediately.
                </p>

                <div className="my-3 flex items-center gap-3 text-[11px] text-slate-500">
                  <span className="h-px flex-1 bg-white/10" />
                  <span>OR pick a local file from your device</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".exe,.msi,.apk,.aab,.zip,.rar,.7z,.json,.html,.js,.ts,.py,.dart"
                  onChange={handleFilePick}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:bg-white/[0.05]"
                >
                  <Upload className="h-4 w-4 text-violet-300" />
                  <span>
                    {pickedFile
                      ? `Selected: ${pickedFile.name} (${formatBytes(pickedFile.size)})`
                      : 'Choose .exe, .apk, .zip or source file'}
                  </span>
                </button>
              </div>

              {/* Title & Version */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="release-title" className="block text-xs font-medium text-slate-300">
                    App / Software Name
                  </label>
                  <input
                    id="release-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. AutoLead Bot Desktop"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0a12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="release-version" className="block text-xs font-medium text-slate-300">
                    Version
                  </label>
                  <input
                    id="release-version"
                    type="text"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    placeholder="v1.0.0"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0a12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* File Name & Size */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="release-filename" className="block text-xs font-medium text-slate-300">
                    Download File Name
                  </label>
                  <input
                    id="release-filename"
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="e.g. AutoLead-Setup.exe"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0a12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="release-size" className="block text-xs font-medium text-slate-300">
                    File Size (optional)
                  </label>
                  <input
                    id="release-size"
                    type="text"
                    value={fileSize}
                    onChange={(e) => setFileSize(e.target.value)}
                    placeholder="e.g. 14.8 MB"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0a12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="release-desc" className="block text-xs font-medium text-slate-300">
                  Short Description
                </label>
                <textarea
                  id="release-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Briefly explain what this software, APK, or source code does..."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0a12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-white/12 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-opacity hover:opacity-95"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add to Downloads</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
