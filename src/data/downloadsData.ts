export type DownloadCategory = 'All' | 'exe' | 'apk' | 'source';

export interface DownloadItem {
  id: string;
  title: string;
  category: Exclude<DownloadCategory, 'All'>;
  fileExtension: string;
  fileName: string;
  version: string;
  platform: string;
  description: string;
  highlights: string[];
  downloadUrl: string;
  updatedAt: string;
}

export const DOWNLOAD_CATEGORIES: { label: string; value: DownloadCategory }[] = [
  { label: 'All Files', value: 'All' },
  { label: 'Windows (.exe)', value: 'exe' },
  { label: 'Android (.apk)', value: 'apk' },
  { label: 'Source Code', value: 'source' },
];

/**
 * Converts single-file Google Drive or Dropbox share URLs into direct 1-click
 * download URLs while preserving folder links intact.
 */
export function normalizeDirectDownloadUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  const gdriveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdriveFileMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${gdriveFileMatch[1]}`;
  }

  const gdriveOpenMatch = trimmed.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);
  if (gdriveOpenMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${gdriveOpenMatch[1]}`;
  }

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

export const DOWNLOADS: DownloadItem[] = [
  {
    id: 'clinic-management-software',
    title: 'Clinic Management Software',
    category: 'exe',
    fileExtension: '.EXE',
    fileName: 'Clinic-Management-Software',
    version: 'Latest Release',
    platform: 'Windows Desktop',
    description:
      'Complete desktop Clinic Management Software built by AL Rafi for managing patient records, appointments, billing, prescriptions, and daily clinic operations smoothly.',
    highlights: ['Patient & Appointment Records', 'Billing & Prescriptions', 'Windows Desktop App'],
    downloadUrl:
      'https://drive.google.com/drive/folders/1T6-K2g8Mk17-ogNraG8LLfoSy9TB3L4y?usp=sharing',
    updatedAt: '2026',
  },
];
