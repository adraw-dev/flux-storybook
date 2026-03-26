/**
 * Orchestrator Service – CDN data fetching, IndexedDB caching, and extraction pipeline.
 * Migrated from Angular's OrchestratorService to a plain-TypeScript module with async/await.
 *
 * The Angular version used RxJS Observables + Angular's HttpClient.
 * This React version uses native fetch + async patterns + IndexedDB for caching.
 */
import { getAppSettings } from '@/config';
import type { ComponentFinalUi } from '../models/components.model';
import type { ComponentData } from '../models/shared.model';
import { chooseSpecificFilter } from '../propertiesCdnExtractor';

const DB_NAME = 'siste-ui';
const DB_VERSION = 1;
const STORE_NAME = 'tokens';

/* ---------- HTTP cache (in-memory, per session) ---------- */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const httpRequestCache = new Map<string, Promise<any>>();
const processedDataCache = new Map<string, Promise<ComponentFinalUi>>();

/* ------------------------------------------------------------------ */
/*  IndexedDB helpers                                                 */
/* ------------------------------------------------------------------ */

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not available'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = (event) =>
      resolve((event.target as IDBOpenDBRequest).result);
    request.onerror = (event) => reject(event);
  });
}

async function getStoredCdn(component: string): Promise<string | null> {
  try {
    const settings = getAppSettings();
    const key = btoa(`${component}Token${settings.versionToken}`);
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const result = req.result;
        resolve(result ? atob(result.data) : null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function addComponentToIndexedDB(component: string, data: any): Promise<void> {
  try {
    const settings = getAppSettings();
    const base64Token = btoa(JSON.stringify(data));
    const key = btoa(`${component}Token${settings.versionToken}`);
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put({ id: key, data: base64Token });
  } catch (err) {
    console.error('Error adding component to IndexedDB:', err);
  }
}

/* ------------------------------------------------------------------ */
/*  Fetch from CDN                                                    */
/* ------------------------------------------------------------------ */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function fetchCdnComponent(component: string): Promise<any> {
  const settings = getAppSettings();
  const url = `${settings.urlBaseFoundation}${component}.json`;
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`CDN fetch failed for "${component}": ${response.status}`);
  }
  return response.json();
}

/**
 * Fetches a component JSON from CDN with in-memory deduplication.
 * Subsequent calls for the same component within 5 s reuse the same Promise.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fetchCdnComponentCached(component: string): Promise<any> {
  if (httpRequestCache.has(component)) {
    return httpRequestCache.get(component)!;
  }
  const promise = fetchCdnComponent(component)
    .then((data) => {
      // Evict after 5 s so stale entries don't persist
      setTimeout(() => httpRequestCache.delete(component), 5000);
      return data;
    })
    .catch((err) => {
      httpRequestCache.delete(component);
      throw err;
    });
  httpRequestCache.set(component, promise);
  return promise;
}

/* ------------------------------------------------------------------ */
/*  Extraction pipeline                                               */
/* ------------------------------------------------------------------ */

function startExtraction(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rawJson: any,
  componentData: ComponentData,
): ComponentFinalUi {
  const result = chooseSpecificFilter(rawJson, componentData);
  return result ?? ({} as ComponentFinalUi);
}

/* ------------------------------------------------------------------ */
/*  Public API                                                        */
/* ------------------------------------------------------------------ */

/**
 * Main entry point – resolves a component's Figma tokens.
 * 1. Checks IndexedDB cache
 * 2. Falls back to CDN fetch
 * 3. Extracts per-state design data
 */
export async function getComponentTokens(
  componentData: ComponentData,
): Promise<ComponentFinalUi> {
  const cacheKey = generateCacheKey(componentData);

  if (processedDataCache.has(cacheKey)) {
    return processedDataCache.get(cacheKey)!;
  }

  const promise = (async () => {
    // 1. Try IndexedDB
    const stored = await getStoredCdn(componentData.component);
    if (stored) {
      try {
        const json = JSON.parse(stored);
        return startExtraction(json, componentData);
      } catch {
        /* corrupt cache – fall through */
      }
    }

    // 2. Fetch from CDN
    const data = await fetchCdnComponentCached(componentData.component);
    await addComponentToIndexedDB(componentData.component, data);
    return startExtraction(data, componentData);
  })();

  processedDataCache.set(cacheKey, promise);
  return promise;
}

/**
 * Pre-warm CDN data for given component names.
 */
export async function preloadComponents(components: string[]): Promise<void> {
  await Promise.allSettled(
    components.map(async (component) => {
      const stored = await getStoredCdn(component);
      if (!stored) {
        const data = await fetchCdnComponentCached(component);
        await addComponentToIndexedDB(component, data);
      }
    }),
  );
}

/**
 * Clears in-memory caches (useful for testing or forced refresh).
 */
export function clearCache(): void {
  httpRequestCache.clear();
  processedDataCache.clear();
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function generateCacheKey(componentData: ComponentData): string {
  const colorKey = componentData.color ? `_${componentData.color}` : '';
  return `${componentData.component}_${componentData.componentName}_${componentData.mode}_${componentData.style}_${componentData.size}_${componentData.state}_${componentData.elementType ?? ''}${colorKey}`;
}
