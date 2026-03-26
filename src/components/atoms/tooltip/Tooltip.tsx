import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { useDesignTokens } from '@/hooks/useDesignTokens';
import { createTooltipComponent } from '@/infrastructure/uiComponentEditor';
import type { ComponentData } from '@/infrastructure/models';
import type { TooltipPosition } from '@/infrastructure/models/enums';
import './Tooltip.css';

export interface TooltipProps {
  /** Tooltip text content */
  text?: string;
  /** Theme mode */
  mode?: 'Light blue' | 'Light green';
  /** Tooltip appearance */
  style?: 'Off' | 'On';
  /** Arrow position relative to trigger element */
  position?: TooltipPosition;
  /** Element that triggers the tooltip */
  children: ReactNode;
  /** Show on hover or always visible */
  isVisible?: boolean;
}

export function Tooltip({
  text = '',
  mode = 'Light blue',
  style = 'On',
  position = 'top',
  children,
  isVisible,
}: Readonly<TooltipProps>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(isVisible ?? false);

  const componentData: ComponentData = useMemo(
    () => ({
      component: 'Tooltip',
      mode,
      componentName: 'tooltip',
      size: 'M',
      state: 'Default',
      style,
    }),
    [mode, style],
  );

  const { styles, loading } = useDesignTokens(
    createTooltipComponent,
    componentData,
    'Default',
  );

  const allData = styles?.data;

  const customProperties = useMemo<CSSProperties>(() => {
    const props: Record<string, string> = {
      '--tooltip-bg-color': `#${allData?.Default?.backgroundColor ?? 'ffffff'}`,
      '--tooltip-text-color': `#${allData?.Default?.label?.color ?? '000000'}`,
      '--tooltip-radius': `${allData?.Default?.cornerRadius ?? 0}px`,
    };

    return props as CSSProperties;
  }, [allData]);

  const handleMouseEnter = useCallback(() => {
    setVisible(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (isVisible !== undefined) {
      setVisible(isVisible);
    }
  }, [isVisible]);

  if (loading) {
    return <div className="tooltip">{children}</div>;
  }

  return (
    <span
      ref={containerRef}
      className="tooltip"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={customProperties}
    >
      {children}

      {visible && text && (
        <div
          className={`tooltip__content tooltip__content--${position}`}
          style={styles?.mainStyles as CSSProperties}
          role="tooltip"
        >
          {text}
        </div>
      )}
    </span>
  );
}
