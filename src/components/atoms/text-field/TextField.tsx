/**
 * TextField component – Atom.
 * Migrated from Angular's TextFieldComponent (siste-ui-text-field).
 *
 * Supports both controlled and uncontrolled modes.
 * Fetches design tokens from CDN via createTextFieldComponent.
 * Applies per-state CSS custom properties for background/placeholder color.
 */
import {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
  type CSSProperties,
  type ChangeEvent,
  type KeyboardEvent,
  type FocusEvent,
} from 'react';
import { useDesignTokens } from '@/hooks/useDesignTokens';
import { createTextFieldComponent } from '@/infrastructure/uiComponentEditor';
import { ensureIconsInitialized } from '@/infrastructure/iconService';
import type { ComponentData } from '@/infrastructure/models';
import type { ComponentFinalUi } from '@/infrastructure/models/components.model';
import './TextField.css';

/* ------------------------------------------------------------------ */
/*  Props                                                             */
/* ------------------------------------------------------------------ */

export interface TextFieldProps {
  /** Theme mode */
  readonly mode?: 'Light blue' | 'Light green';
  readonly size?: 'XS' | 'S' | 'M';
  /** HTML id */
  readonly id?: string;
  /** Label text above the input */
  readonly label?: string;
  /** Input type */
  readonly type?: string;
  /** Error message to display */
  readonly error?: string;
  /** Placeholder text */
  readonly placeholder?: string;
  /** Min length validation */
  readonly minLength?: number;
  /** Max length validation */
  readonly maxLength?: number;
  /** Show "(Opcional)" after the label */
  readonly optional?: boolean;
  /** Autocomplete attribute */
  readonly autoComplete?: string;
  /** FontAwesome class for left icon */
  readonly iconLeft?: string;
  /** FontAwesome class for right icon */
  readonly iconRight?: string;
  /** Read-only input */
  readonly readOnly?: boolean;
  /** Force error state externally */
  readonly hasError?: boolean;
  /** Disabled state */
  readonly isDisabled?: boolean;

  /* --- Controlled mode --- */
  /** Controlled value */
  readonly value?: string;
  /** Change callback (emits string value) */
  readonly onChange?: (value: string) => void;

  /* --- Events --- */
  readonly onClickIconRight?: () => void;
  readonly onClickInput?: () => void;
  readonly onEnter?: (value: string) => void;
  readonly onBlur?: () => void;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function TextField({
  mode = 'Light blue',
  size = 'M',
  id = 'text-field',
  label = '',
  type = 'text',
  error = '',
  placeholder = '',
  minLength = 0,
  maxLength = 60,
  optional = false,
  autoComplete = 'off',
  iconLeft = '',
  iconRight = '',
  readOnly = false,
  hasError = false,
  isDisabled = false,
  value,
  onChange,
  onClickIconRight,
  onClickInput,
  onEnter,
  onBlur,
}: TextFieldProps) {
  // Load FontAwesome once
  useEffect(() => {
    ensureIconsInitialized();
  }, []);

  /* --- local state ------------------------------------------------ */
  const [internalValue, setInternalValue] = useState('');
  const [isTouched, setIsTouched] = useState(false);
  const [currentState, setCurrentState] = useState<string>('Default');
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const displayValue = isControlled ? value : internalValue;

  /* --- token fetching --------------------------------------------- */
  const componentData: ComponentData = useMemo(
    () => ({
      component: 'Text field',
      mode,
      componentName: 'textField',
      size,
      state: 'Default',
      style: 'Primary',
    }),
    [mode, size],
  );

  const initialState = isDisabled ? 'Disabled' : 'Default';
  const { styles, loading } = useDesignTokens(
    createTextFieldComponent,
    componentData,
    initialState,
  );

  /* --- derived data ----------------------------------------------- */
  const allData = styles?.data as ComponentFinalUi | undefined;

  const shouldShowError = useMemo(() => {
    if (hasError) return true;
    if (!isControlled && isTouched && !!error) return true;
    return false;
  }, [hasError, isControlled, isTouched, error]);

  // Compute effective visual state
  const effectiveState = useMemo(() => {
    if (isDisabled) return 'Disabled';
    if (shouldShowError) return 'Error';
    return currentState;
  }, [isDisabled, shouldShowError, currentState]);

  /* --- CSS custom properties (mirrors Angular getColorStates) ----- */
  const customProperties = useMemo<CSSProperties>(() => {
    if (!allData) return {};
    const props: Record<string, string> = {};
    const states = ['Default', 'Disabled', 'Hover', 'Pressed'] as const;
    for (const st of states) {
      if (st === 'Default') {
        props['--input-placeholderColor'] = `#${allData[st]?.helper?.color ?? 'aaa'}`;
      }
      props[`--${st.toLowerCase()}-input-backgroundColor`] =
        `#${allData[st]?.input?.backgroundColor ?? 'fff'}`;
    }
    return props as CSSProperties;
  }, [allData]);

  /* --- dynamic border/box-shadow for current state ---------------- */
  const dynamicInputStyles = useMemo<CSSProperties>(() => {
    if (!allData) return {};
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const stateData = (allData as any)[effectiveState];
    if (!stateData) return {};

    const result: CSSProperties = {
      borderRadius: `${stateData.input?.cornerRadius ?? 4}px`,
    };

    if (effectiveState === 'Focus') {
      result.boxShadow = `0 0 0 2px #${stateData.input?.strokeColor ?? '000'}`;
      result.border = '1px solid #fafafa';
    } else {
      result.border = `${stateData.input?.strokeWeight ?? 1}px solid #${stateData.input?.strokeColor ?? 'ccc'}`;
      result.boxShadow = 'none';
    }

    return result;
  }, [allData, effectiveState]);

  /* --- event handlers --------------------------------------------- */
  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const v = e.target.value;
      if (!isControlled) setInternalValue(v);
      onChange?.(v);
    },
    [isControlled, onChange],
  );

  const handleBlur = useCallback(
    (_e: FocusEvent<HTMLInputElement>) => {
      if (!isControlled) setIsTouched(true);
      setCurrentState('Default');
      onBlur?.();
    },
    [isControlled, onBlur],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.stopPropagation();
        e.preventDefault();
        onEnter?.(displayValue);
      }
    },
    [displayValue, onEnter],
  );

  const setState = useCallback(
    (state: string) => {
      if (isDisabled) return;
      setCurrentState(state);
    },
    [isDisabled],
  );

  /* --- render ----------------------------------------------------- */
  if (loading) return null;

  const inputClasses = [
    'styleInput',
    iconLeft && 'styleInput--with-left-icon',
    iconRight && 'styleInput--with-right-icon',
    iconLeft && iconRight && 'styleInput--with-both-icons',
  ]
    .filter(Boolean)
    .join(' ');

  const combinedInputStyles: CSSProperties = {
    ...(styles?.mainStyles as CSSProperties),
    ...customProperties,
    ...dynamicInputStyles,
  };

  return (
    <div
      className="containerTextField"
      style={styles?.displayStyles as CSSProperties}
    >
      {label && (
        <label
          htmlFor={id}
          className="labelStyles"
          style={styles?.labelStyles as CSSProperties}
        >
          {label}
          {optional && (
            <span style={styles?.optionalStyles as CSSProperties}>
              (Opcional)
            </span>
          )}
        </label>
      )}

      <div className="input-wrapper">
        {iconLeft && (
          <div
            className="input-icon input-icon--left"
            style={styles?.iconStyle as CSSProperties}
          >
            <i className={iconLeft} />
          </div>
        )}

        <input
          ref={inputRef}
          className={inputClasses}
          style={combinedInputStyles}
          type={type}
          id={id}
          value={displayValue}
          minLength={minLength}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete={autoComplete}
          readOnly={readOnly}
          disabled={isDisabled}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onClick={() => {
            onClickInput?.();
          }}
          onPointerEnter={() => setState('Hover')}
          onPointerLeave={() => setState('Default')}
          onMouseDown={() => setState('Pressed')}
          onMouseUp={() => setState('Default')}
          onBlur={handleBlur}
          onFocus={() => setState('Focus')}
        />

        {iconRight && (
          <button
            type="button"
            className={`input-icon input-icon--right${isDisabled ? ' input-icon--disabled' : ''}`}
            style={styles?.icon1Style as CSSProperties}
            onClick={() => onClickIconRight?.()}
          >
            <i className={iconRight} />
          </button>
        )}
      </div>

      <div className="text-error-container">
        {shouldShowError && error && (
          <span
            className="error-message show"
            style={styles?.errorStyles as CSSProperties}
          >
            <i className="fa-solid fa-circle-x icon-size" />
            {error}
          </span>
        )}
      </div>
    </div>
  );
}
