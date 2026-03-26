/**
 * useDesignTokens – React hook that loads Figma design tokens for a component.
 *
 * Replaces the Angular pattern of subscribing to OrchestratorService
 * inside ngOnInit and manually triggering change detection.
 */
import { useState, useEffect } from 'react';
import type { ComponentData, UiComponentStyles } from '@/infrastructure/models';

type TokenFetcher = (
  componentData: ComponentData,
  state: string,
) => Promise<UiComponentStyles>;

/**
 * @param fetcher  The async function that fetches + assembles style tokens
 * @param componentData  Descriptor for the CDN lookup
 * @param state  Initial design state (e.g. 'Default')
 */
export function useDesignTokens(
  fetcher: TokenFetcher,
  componentData: ComponentData | null,
  state: string,
): { styles: UiComponentStyles | null; loading: boolean } {
  const [styles, setStyles] = useState<UiComponentStyles | null>(null);
  const [loading, setLoading] = useState(true);

  // Serialize componentData so the effect only re-runs when the data really changes
  const dataKey = componentData ? JSON.stringify(componentData) : '';

  useEffect(() => {
    if (!componentData) return;
    let cancelled = false;
    setLoading(true);

    fetcher(componentData, state)
      .then((result) => {
        if (!cancelled) {
          setStyles(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('useDesignTokens error:', err);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataKey, state]);

  return { styles, loading };
}
