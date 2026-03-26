/**
 * Button component – Atom.
 * Migrated from Angular's ButtonComponent (siste-ui-button).
 *
 * Behaviour replicated:
 *  - Fetches design tokens from CDN via createButtonComponent
 *  - Applies per-state CSS custom properties for hover/pressed/focus/disabled
 *  - Supports icon left/right, multiple variants, sizes, modes
 */
import { useMemo, useEffect, type CSSProperties, type ReactNode } from 'react';
import { useDesignTokens } from '@/hooks/useDesignTokens';
import { createButtonComponent } from '@/infrastructure/uiComponentEditor';
import { ensureIconsInitialized } from '@/infrastructure/iconService';
import type { ComponentData } from '@/infrastructure/models';
import type { ComponentFinalUi } from '@/infrastructure/models/components.model';
import './Button.css';

/* ------------------------------------------------------------------ */
/*  Props                                                             */
/* ------------------------------------------------------------------ */

export interface ButtonProps {
  /** Content labels or child elements */
  children?: ReactNode;
  /** Visual variant */
  variant?:
    | 'Primary'
    | 'Secondary'
    | 'Tertiary'
    | 'Destruction'
    | 'Destruction ghost'
    | 'Ghost';
  /** Size token */
  size?: 'XS' | 'S' | 'M' | 'L';
  /** Theme mode */
  mode?: 'Light blue' | 'Light green' | 'Dark green' | 'Dark blue';
  /** Show an icon alongside text */
  showIcon?: boolean;
  /** FontAwesome class for the icon */
  icon?: string;
  /** Icon position relative to text */
  positionIcon?: 'Left' | 'Right';
  /** HTML id attribute */
  id?: string;
  /** Disabled state */
  isDisabled?: boolean;
  /** Click handler */
  onClick?: () => void;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function Button({
  children,
  variant = 'Primary',
  size = 'M',
  mode = 'Light blue',
  showIcon = false,
  icon = '',
  positionIcon = 'Left',
  id = 'boton',
  isDisabled = false,
  onClick,
}: ButtonProps) {
  // Load FontAwesome once
  useEffect(() => {
    ensureIconsInitialized();
  }, []);

  // Build component data descriptor (mirrors Angular)
  const componentData: ComponentData = useMemo(
    () => ({
      component: 'Common button',
      mode,
      componentName: 'commonButton',
      style: variant,
      size,
      state: 'Default',
      elementType: 'atom',
    }),
    [mode, variant, size],
  );

  const { styles, loading } = useDesignTokens(
    createButtonComponent,
    componentData,
    'Default',
  );

  // Derive CSS custom properties from tokens (identical logic to Angular)
  const customProperties = useMemo<CSSProperties>(() => {
    const data = styles?.data as ComponentFinalUi | undefined;
    if (!data) return {};

    const props: Record<string, string> = {};
    const states = ['Default', 'Focus', 'Hover', 'Pressed', 'Disabled'] as const;

    for (const state of states) {
      if (state === 'Disabled') {
        props[`--${state.toLowerCase()}-button-opacity`] = `${data?.[state]?.opacity ?? 0.3}`;
      }
      if (state === 'Focus') {
        props[`--${state.toLowerCase()}-button-color`] = `#${data?.[state]?.strokes?.color ?? 'fff'}`;
      } else {
        const bg = data?.[state]?.backgroundColor;
        props[`--${state.toLowerCase()}-button-color`] =
          bg === '9747ff' ? 'transparent' : `#${bg ?? 'fff'}`;
      }
    }

    return props as CSSProperties;
  }, [styles]);

  if (loading) return null; // Render nothing until tokens arrive

  const mainStyles: CSSProperties = {
    ...(styles?.mainStyles as CSSProperties),
    ...customProperties,
  };

  const iconCss: CSSProperties = (styles?.iconStyle as CSSProperties) ?? {};

  return (
    <button
      className="commonButton"
      style={mainStyles}
      id={id}
      type="button"
      disabled={isDisabled}
      onClick={onClick}
    >
      {showIcon && positionIcon === 'Left' && (
        <span className="styleIcon" style={iconCss}>
          <i className={icon} />
        </span>
      )}
      {children}
      {showIcon && positionIcon === 'Right' && (
        <span className="styleIcon" style={iconCss}>
          <i className={icon} />
        </span>
      )}
    </button>
  );
}
