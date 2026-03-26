import { useEffect, useMemo, type CSSProperties } from 'react';
import { useDesignTokens } from '@/hooks/useDesignTokens';
import { createButtonComponent } from '@/infrastructure/uiComponentEditor';
import { ensureIconsInitialized } from '@/infrastructure/iconService';
import type { ComponentData } from '@/infrastructure/models';
import type { ComponentFinalUi } from '@/infrastructure/models/components.model';
import { Badge } from '../badge';

import './IconButton.css';

export interface IconButtonProps {
  icon?: string;
  mode?: 'Light blue' | 'Light green' | 'Dark green' | 'Dark blue';
  variant?: 'Primary' | 'Secondary' | 'Tertiary' | 'Destruction' | 'Destruction ghost' | 'Ghost';
  id?: string;
  isActive?: boolean;
  size?: 'XXS' | 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  isDisabled?: boolean;
  showTooltip?: boolean;
  tooltipText?: string;
  hasBadge?: boolean;
  badgeNumber?: string;
  onClick?: () => void;
  classname?: string;
}

export function IconButton({
  icon = '',
  mode = 'Light blue',
  variant = 'Primary',
  id = 'iconButton',
  isActive = false,
  size = 'M',
  isDisabled = false,
  showTooltip = false,
  tooltipText = '',
  hasBadge = false,
  badgeNumber = '',
  onClick,
  classname = '',
}: Readonly<IconButtonProps>) {
  useEffect(() => {
    ensureIconsInitialized();
  }, []);

  const componentData: ComponentData = useMemo(
    () => ({
      component: 'Icon button',
      mode,
      componentName: 'iconButton',
      style: variant,
      size,
      state: isActive ? 'Active' : 'Default',
    }),
    [mode, variant, size, isActive],
  );

  const { styles, loading } = useDesignTokens(
    createButtonComponent,
    componentData,
    isActive ? 'Active' : 'Default',
  );

  const customProperties = useMemo<CSSProperties>(() => {
    const data: ComponentFinalUi | undefined = styles?.data;
    if (!data) return {};

    const props: Record<string, string> = {};
    const states = ['Default', 'Focus', 'Hover', 'Active', 'Pressed', 'Disabled'] as const;

    for (const state of states) {
      if (state === 'Disabled') {
        props[`--${state.toLowerCase()}-iconButton-opacity`] = `${data?.[state]?.opacity ?? 0.3}`;
      }
      if (state === 'Focus') {
        props[`--${state.toLowerCase()}-iconButton-color`] = `#${data?.[state]?.strokes?.color ?? '000'}`;
      } else {
        const bg = data?.[state]?.backgroundColor;
        props[`--${state.toLowerCase()}-iconButton-color`] =
          bg === '9747ff' ? 'transparent' : `#${bg ?? '000'}`;
      }
    }

    return props as CSSProperties;
  }, [styles]);

  if (loading) return null;

  const mainStyles: CSSProperties = {
    ...(styles?.mainStyles as CSSProperties),
    ...customProperties,
  };

  const title = showTooltip && !isDisabled ? tooltipText : undefined;
  const showBadge = hasBadge && size !== 'XXS';

  let badgeClass = 'position-badge position-badge__extra-large';
  if (size === 'XS' || size === 'S') {
    badgeClass = 'position-badge position-badge__small';
  } else if (size === 'M') {
    badgeClass = 'position-badge position-badge__medium';
  } else if (size === 'L' || size === 'XL') {
    badgeClass = 'position-badge position-badge__large';
  }

  return (
    <div className="icon-button-wrapper" title={title}>
      <div className="icon-button-container">
        {showBadge && (
          <span className={badgeClass}>
            <Badge
              variant="Destruction"
              text={size === 'XS' || size === 'S' || size === 'M' ? '' : badgeNumber}
              size={size === 'XS' || size === 'S' || size === 'M' ? 'XXS' : 'XS'}
              type="Number"
            />
          </span>
        )}
        <button
          className={`iconButton ${classname}`}
          id={id}
          type="button"
          style={mainStyles}
          disabled={isDisabled}
          onClick={onClick}
        >
          <div>
            <i className={icon} />
          </div>
        </button>
      </div>
    </div>
  );
}
