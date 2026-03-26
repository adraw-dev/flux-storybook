/**
 * Icon Service – loads FontAwesome stylesheets from the CDN.
 * Migrated from Angular's IconService.
 */
import { getAppSettings } from '@/config';

let faInitialized = false;
let initializationPromise: Promise<void> | null = null;

function loadStylesheet(href: string): Promise<void> {
  const settings = getAppSettings();
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${settings.urlBaseFontawesome}${href}`;
    link.crossOrigin = 'anonymous';

    link.onload = () => resolve();
    link.onerror = (error) => {
      const message =
        error instanceof Error
          ? error.message
          : typeof error === 'string'
            ? error
            : 'Failed to load stylesheet';
      reject(new Error(message));
    };

    document.head.appendChild(link);
  });
}

/**
 * Ensures FontAwesome CSS is loaded once. Safe to call multiple times.
 */
export async function ensureIconsInitialized(): Promise<void> {
  if (faInitialized) return;
  initializationPromise ??= loadStylesheet('css/all.min.css').then(() => {
    faInitialized = true;
  });
  return initializationPromise;
}
