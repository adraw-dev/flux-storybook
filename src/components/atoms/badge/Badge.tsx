import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createBadgeComponent } from '@/infrastructure/uiComponentEditor';
import { ensureIconsInitialized } from '@/infrastructure/iconService';

import './Badge.css';

export type BadgeColor =
  | 'Success'
  | 'Destruction'
  | 'Warning'
  | 'Orange'
  | 'Turquoise'
  | 'Violet'
  | 'Green Brand'
  | 'Green Grey'
  | 'Blue Brand'
  | 'Blue Grey';

export interface BadgeProps {
  variant?: BadgeColor;
  size?: 'XXS' | 'XS' | 'S' | 'M' | 'L' | 'XL';
  type?: 'Number' | 'Icon' | 'Text';
  icon?: string;
  text?: string;
  id?: string;
}

export function Badge({
  variant = 'Success',
  size = 'M',
  type = 'Number',
  icon = '',
  text = '',
  id = 'badge',
}: Readonly<BadgeProps>) {
  const [mainStyles, setMainStyles] = useState<Record<string, string>>({});
  const [iconStyle, setIconStyle] = useState<Record<string, string>>({});
  const [labelStyle, setLabelStyle] = useState<Record<string, string>>({});
  const [colorStyle, setColorStyle] = useState<Record<string, string>>({});

  useEffect(() => {
    ensureIconsInitialized();
  }, []);

  useEffect(() => {
    let cancelled = false;
    createBadgeComponent({
      component: 'Badge',
      componentName: 'Badge',
      mode: type,
      style: variant,
      size,
      state: 'default',
    })
      .then((data) => {
        if (cancelled) return;
        setMainStyles(data.mainStyles ?? {});
        setColorStyle(data.colorsStyles ?? {});
        setIconStyle(data.iconStyle ?? {});
        setLabelStyle(data.labelStyles ?? {});
      })
      .catch((error) => {
        console.error('Error loading Badge styles:', error);
      });

    return () => {
      cancelled = true;
    };
  }, [variant, size, type]);

  const customProperties = useMemo<CSSProperties>(() => {
    const styles: Record<string, string> = {
      '--badge-color': colorStyle.color ?? '#ffffff',
      '--badge-font-size': '0px',
    };

    if (type === 'Number' && size !== 'XXS') {
      styles['--badge-font-size'] = labelStyle.fontSize ?? '0px';
    } else if (type === 'Icon' && size !== 'XXS') {
      styles['--badge-font-size'] = iconStyle.fontSize ?? '0px';
    }

    return styles as CSSProperties;
  }, [colorStyle, iconStyle, labelStyle, size, type]);

  return (
    <span className="ui-badge" style={{ ...(mainStyles as CSSProperties), ...customProperties }} id={id}>
      {type === 'Icon' && icon && (
        <span className="ui-badge-icon">
          <i className={icon} />
        </span>
      )}
      {text && (
        <span
          className={`ui-badge-text${size === 'XS' ? ' ui-badge-text__font-weight-normal' : ' ui-badge-text__font-weight-bold'}`}
          style={labelStyle as CSSProperties}
        >
          {text}
        </span>
      )}
    </span>
  );
}
