import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react';
import { useDesignTokens } from '@/hooks/useDesignTokens';
import { createCheckboxComponent } from '@/infrastructure/uiComponentEditor';
import type { ComponentData } from '@/infrastructure/models';
import './CheckBox.css';

export interface CheckBoxValueChange {
  value: string | number;
  checked: boolean;
}

export interface CheckBoxProps {
  label?: string;
  value?: string | number;
  mode?: 'Light blue' | 'Light green';
  disabled?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  id?: string;
  name?: string;
  onCheckedChange?: (checked: boolean) => void;
  onValueChange?: (payload: CheckBoxValueChange) => void;
}

export function CheckBox({
  label = '',
  value = '',
  mode = 'Light blue',
  disabled = false,
  checked,
  defaultChecked = false,
  indeterminate = false,
  id,
  name,
  onCheckedChange,
  onValueChange,
}: Readonly<CheckBoxProps>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const generatedId = useMemo(
    () => {
      const baseId = String(name ?? value ?? label)
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .join('-');

      return id ?? `checkbox-${baseId || 'field'}`;
    },
    [id, label, name, value],
  );

  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const resolvedChecked = isControlled ? checked : internalChecked;

  const componentData: ComponentData = useMemo(
    () => ({
      component: 'Checkbox',
      state: 'Default',
      size: 'M',
      componentName: 'checkbox',
      style: 'Default',
      mode,
    }),
    [mode],
  );

  const { styles, loading } = useDesignTokens(
    createCheckboxComponent,
    componentData,
    'Default',
  );

  const allData = styles?.data;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const customProperties = useMemo<CSSProperties>(() => {
    const uncheckedStyles = styles?.colorsStyles as
      | { backgroundColor?: string; borderColor?: string }
      | undefined;

    const props: Record<string, string> = {
      '--checkbox-mark-color': mode === 'Light blue' ? '#ffffff' : '#000000',
    };

    if (uncheckedStyles?.backgroundColor) {
      props['--default-uncheck-background-color'] = uncheckedStyles.backgroundColor;
    }

    if (uncheckedStyles?.borderColor) {
      props['--default-uncheck-border-color'] = uncheckedStyles.borderColor;
    }

    const states = ['Default', 'Hover', 'Pressed', 'Disabled'] as const;
    for (const state of states) {
      props[`--${state.toLowerCase()}-checkbox-color`] =
        `#${allData?.[state]?.strokes?.color ?? '000000'}`;
    }

    props['--focus-color'] = `#${allData?.Focus?.backgroundColor ?? '000000'}`;
    props['--checkbox-radius'] = `${allData?.Default?.cornerRadius ?? 4}px`;

    return props as CSSProperties;
  }, [allData, mode, styles?.colorsStyles]);

  const emitValue = useCallback(
    (nextChecked: boolean) => {
      onCheckedChange?.(nextChecked);
      onValueChange?.({ value, checked: nextChecked });
    },
    [onCheckedChange, onValueChange, value],
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (disabled) {
        return;
      }

      const nextChecked = event.target.checked;
      if (!isControlled) {
        setInternalChecked(nextChecked);
      }
      emitValue(nextChecked);
    },
    [disabled, emitValue, isControlled],
  );

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      inputRef.current?.click();
    }
  }, []);

  if (loading) {
    return null;
  }

  return (
    <div className="checkBox" style={customProperties}>
      <label
        className={`checkBox__label${disabled ? ' checkBox__label--disabled' : ''}`}
        style={styles?.labelStyles as CSSProperties}
        htmlFor={generatedId}
      >
        <input
          ref={inputRef}
          id={generatedId}
          name={name}
          className="checkBox__input"
          type="checkbox"
          value={String(value)}
          checked={resolvedChecked}
          disabled={disabled}
          aria-checked={indeterminate ? 'mixed' : resolvedChecked}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <span
          className={`checkBox__box${indeterminate ? ' checkBox__box--indeterminate' : ''}`}
          aria-hidden="true"
        />
        {label && <span className="checkBox__text">{label}</span>}
      </label>
    </div>
  );
}
