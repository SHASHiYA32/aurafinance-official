/**
 * Download data for the "Download" drawer. Newest release first.
 *
 *  - Put each APK in /public/downloads/ using the file name below (or change `url` to any link).
 *  - iOS: the latest version is the web app (WEB_PORTAL_URL), installed from Safari with Add to Home Screen.
 *    If you later publish on the App Store, put its link in `url` instead.
 *  - Older iOS builds cannot be installed from the App Store, so previous versions are Android-only.
 *  - The 0.9.0 and 0.8.0 entries are SAMPLE data so you can see the version list. Replace or delete them.
 */
/** The web app that iPhone and iPad users install to their Home Screen. */
export const WEB_PORTAL_URL = 'https://aurafinance-official.vercel.app/';

export interface Build {
  /** Button text when `url` is set. */
  label: string;
  url: string | null;
  /** Small line under the platform name, e.g. requirements and size. */
  meta: string;
  /** Shown under the button, e.g. why a download is unavailable. */
  note?: string;
}

export interface Release {
  version: string;
  date: string;
  notes: string[];
  android: Build;
  ios: Build;
}

const OLD_IOS: Build = {
  label: 'Not available',
  url: null,
  meta: 'iOS 16 or later',
  note: 'Older iOS versions are not available. The web portal always runs the latest version.',
};

export const releases: Release[] = [
  {
    version: '1.0.0',
    date: 'Dec 18, 2026',
    notes: [
      'Blue and purple redesign with pill-shaped controls',
      'Encrypted cloud backup and restore with Pro',
      'Report and CSV export',
      'Bottom-drawer confirmations and fluid animations',
    ],
    android: { label: 'Download APK', url: '/downloads/AuraFinance-1.0.0.apk', meta: 'Android 8 or later', note: 'You may need to allow installs from your browser the first time.' },
    ios: { label: 'Open web portal', url: WEB_PORTAL_URL, meta: 'Safari on iPhone and iPad', note: 'Opens the app in a new tab. Then add it to your Home Screen with the steps below.' },
  },
  {
    version: '0.9.0',
    date: 'Dec 1, 2026',
    notes: ['Budgets with month-end saved or over', 'Recurring transactions', 'In-app update notice'],
    android: { label: 'Download APK', url: '/downloads/AuraFinance-0.9.0.apk', meta: 'Android 8 or later' },
    ios: OLD_IOS,
  },
  {
    version: '0.8.0',
    date: 'Nov 14, 2026',
    notes: ['First public beta', 'Expense and income tracking', 'PIN and biometric lock'],
    android: { label: 'Download APK', url: '/downloads/AuraFinance-0.8.0.apk', meta: 'Android 8 or later' },
    ios: OLD_IOS,
  },
];
