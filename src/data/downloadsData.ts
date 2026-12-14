export type DownloadCategory = 'All' | 'exe' | 'apk' | 'source';

export interface DownloadItem {
  id: string;
  title: string;
  category: Exclude<DownloadCategory, 'All'>;
  fileExtension: string;
  fileName: string;
  version: string;
  fileSize: string;
  platform: string;
  description: string;
  highlights: string[];
  /**
   * Direct file path inside /public/downloads/ (e.g. "/downloads/my-app.exe")
   * OR an external link (GitHub Releases, Google Drive, Dropbox, Hostinger).
   * Google Drive & Dropbox share links are automatically converted into instant
   * one-click direct download links.
   */
  downloadUrl: string;
  updatedAt: string;
  isCustom?: boolean;
}

export const DOWNLOAD_CATEGORIES: { label: string; value: DownloadCategory }[] = [
  { label: 'All Files', value: 'All' },
  { label: 'Windows (.exe)', value: 'exe' },
  { label: 'Android (.apk)', value: 'apk' },
  { label: 'Source Code', value: 'source' },
];

/**
 * Converts standard Google Drive or Dropbox share URLs into direct 1-click
 * download URLs so clicking immediately begins the download.
 */
export function normalizeDirectDownloadUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Google Drive: https://drive.google.com/file/d/<FILE_ID>/view?...
  const gdriveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdriveFileMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${gdriveFileMatch[1]}`;
  }

  // Google Drive: https://drive.google.com/open?id=<FILE_ID>
  const gdriveOpenMatch = trimmed.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);
  if (gdriveOpenMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${gdriveOpenMatch[1]}`;
  }

  // Dropbox: convert dl=0 to dl=1
  if (trimmed.includes('dropbox.com')) {
    if (trimmed.includes('dl=0')) {
      return trimmed.replace('dl=0', 'dl=1');
    }
    if (!trimmed.includes('dl=1')) {
      return `${trimmed}${trimmed.includes('?') ? '&' : '?'}dl=1`;
    }
  }

  return trimmed;
}

/**
 * Default releases showcase.
 * To add permanent files to your deployed site, place your .exe / .apk / .zip
 * inside /public/downloads/ and point downloadUrl to "/downloads/your-file.exe",
 * or paste your GitHub Release / Google Drive direct link below.
 */
export const DEFAULT_DOWNLOADS: DownloadItem[] = [
  {
    id: 'ai-lead-desktop-suite',
    title: 'AL Rafi AI Lead Automation Suite',
    category: 'exe',
    fileExtension: '.EXE',
    fileName: 'AL-Rafi-AI-Lead-Suite-v1.2-Setup.exe',
    version: 'v1.2.0',
    fileSize: '24.6 MB',
    platform: 'Windows 10 / 11 (64-bit)',
    description:
      'Desktop launcher for managing WhatsApp outreach queues, webhook triggers, and automated CRM lead exports in one lightweight Windows app.',
    highlights: ['64-bit Installer', 'n8n Webhook Ready', 'Offline Queue Sync'],
    downloadUrl: '/downloads/AL-Rafi-AI-Lead-Suite-v1.2-Setup.exe',
    updatedAt: '2026',
  },
  {
    id: 'client-portal-android',
    title: 'QuickOrder BD — Mobile Commerce App',
    category: 'apk',
    fileExtension: '.APK',
    fileName: 'QuickOrder-BD-v1.4.apk',
    version: 'v1.4.0',
    fileSize: '18.2 MB',
    platform: 'Android 8.0+',
    description:
      'Production Flutter Android build featuring instant product browsing, cash-on-delivery checkout, and direct WhatsApp order confirmation.',
    highlights: ['Flutter Release APK', 'Fast Checkout', 'WhatsApp Order Sync'],
    downloadUrl: '/downloads/QuickOrder-BD-v1.4.apk',
    updatedAt: '2026',
  },
  {
    id: 'n8n-whatsapp-ai-source',
    title: 'n8n WhatsApp AI Sales Agent Blueprint',
    category: 'source',
    fileExtension: '.JSON / Source',
    fileName: 'AL-Rafi-n8n-WhatsApp-AI-Agent.json',
    version: 'v2.1.0',
    fileSize: '42 KB',
    platform: 'n8n · OpenAI · Gemini',
    description:
      'Complete import-ready n8n automation workflow with AI intent routing, Google Sheets lead logging, and automated follow-up triggers.',
    highlights: ['Import-Ready JSON', 'Gemini & GPT Nodes', 'Lead Sheet Sync'],
    downloadUrl: '/downloads/AL-Rafi-n8n-WhatsApp-AI-Agent.json',
    updatedAt: '2026',
  },
  {
    id: 'flutter-starter-source',
    title: 'Dark Glass SaaS & Agency Starter Kit',
    category: 'source',
    fileExtension: '.HTML / Source',
    fileName: 'AL-Rafi-Dark-Agency-Starter.html',
    version: 'v1.0.0',
    fileSize: '16 KB',
    platform: 'HTML · Tailwind · GSAP',
    description:
      'Clean single-file dark landing template with responsive layout, glass cards, and WhatsApp lead CTA — ready to customize and deploy.',
    highlights: ['Single-File Source', 'Mobile Responsive', 'MIT License'],
    downloadUrl: '/downloads/AL-Rafi-Dark-Agency-Starter.html',
    updatedAt: '2026',
  },
];

/**
 * Triggers an immediate browser download without opening popups or leaving the page.
 * Supports local /downloads/* files, blob URLs (uploaded in session), and external direct links.
 */
export async function triggerDirectDownload(item: DownloadItem): Promise<'direct' | 'package'> {
  const resolvedUrl = normalizeDirectDownloadUrl(item.downloadUrl);
  if (!resolvedUrl) return 'package';

  // Locally attached files from the user's device in the current session
  if (resolvedUrl.startsWith('blob:')) {
    const link = document.createElement('a');
    link.href = resolvedUrl;
    link.download = item.fileName || 'download';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return 'direct';
  }

  // Same-origin files hosted in /public/downloads/
  if (resolvedUrl.startsWith('/')) {
    try {
      const response = await fetch(resolvedUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      const expectsHtml = item.fileName.toLowerCase().endsWith('.html');
      const isRealFile = response.ok && (expectsHtml || !contentType.includes('text/html'));

      if (isRealFile) {
        const link = document.createElement('a');
        link.href = resolvedUrl;
        link.download = item.fileName || 'download';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return 'direct';
      }
    } catch {
      // Fall through to generated release package if local binary is not yet uploaded
    }

    // Generate a clean downloadable release package file when the compiled binary isn't uploaded yet
    const releaseManifest = [
      `${item.title} (${item.version})`,
      `==================================================`,
      `Author: Imam Hasan Al Rafi (AL Rafi)`,
      `Category: ${item.fileExtension} · ${item.platform}`,
      `Expected Binary: ${item.fileName}`,
      `Size: ${item.fileSize}`,
      ``,
      `Description:`,
      `${item.description}`,
      ``,
      `Highlights: ${item.highlights.join(' | ')}`,
      ``,
      `Need the latest compiled build or custom license?`,
      `WhatsApp: https://wa.me/8801637715707`,
      `Email: freelancerrafi44@gmail.com`,
      ``,
      `[Owner Note: Drop "${item.fileName}" into /public/downloads/ or update downloadUrl`,
      `with your GitHub Release / Google Drive direct link to serve the full binary.]`,
    ].join('\n');

    const blob = new Blob([releaseManifest], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = `${item.id}-${item.version}-release-info.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    return 'package';
  }

  // External direct download links (GitHub Releases, Google Drive direct, Dropbox, Hostinger, etc.)
  const link = document.createElement('a');
  link.href = resolvedUrl;
  link.download = item.fileName || '';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return 'direct';
}
