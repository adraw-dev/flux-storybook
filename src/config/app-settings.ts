/**
 * App Settings configuration for the Design System.
 * Migrated from Angular's AppSettingsService abstract class.
 *
 * Provides base URLs for the CDN foundation tokens and FontAwesome assets,
 * along with the current design token version.
 */
export interface AppSettings {
  /** Base URL for the foundation UI token JSONs on the CDN */
  urlBaseFoundation: string;
  /** Base URL for FontAwesome assets on the CDN */
  urlBaseFontawesome: string;
  /** Current version string for token cache-busting */
  versionToken: string;
}

/**
 * Default (non-dev / production-like) settings.
 * Matches Angular's AppSettingsServiceDynamic (non-dev).
 */
export const appSettings: AppSettings = {
  urlBaseFoundation:
    'https://stoconopatomic.blob.core.windows.net/foundation-ui/alphaStableV2/',
  urlBaseFontawesome:
    'https://stoconopatomic.blob.core.windows.net/foundation-ui/fontawesome/v7/',
  versionToken: '1.29.0',
};

/**
 * Development settings (manual-optimise CDN path).
 * Matches Angular's AppSettingsServiceDynamic (dev).
 */
export const appSettingsDev: AppSettings = {
  urlBaseFoundation:
    'https://stoconopatomic.blob.core.windows.net/foundation-ui/manualOptimize/',
  urlBaseFontawesome:
    'https://stoconopatomic.blob.core.windows.net/foundation-ui/fontawesome/v7/',
  versionToken: '1.29.0',
};

/**
 * Returns the active settings based on the current environment.
 * Override by setting VITE_DS_ENV=dev in your .env file.
 */
export function getAppSettings(): AppSettings {
  const env = import.meta.env.VITE_DS_ENV;
  return env === 'dev' ? appSettingsDev : appSettings;
}
