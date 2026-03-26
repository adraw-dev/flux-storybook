/**
 * UI Component Editor Service – orchestrates token fetching + style assembly.
 * Migrated from Angular's UiComponentEditorService.
 *
 * In Angular this was an @Injectable service using RxJS Observables.
 * In React this is a set of async functions returning UiComponentStyles.
 */
import { getComponentTokens } from '../orchestrator';
import type { ComponentData, UiComponentStyles } from '../models/shared.model';
import type { ComponentFinalUi } from '../models/components.model';
import {
  getFillStyles,
  getHeightStyles,
  getTextFontSizeStyles,
  getTextStyles,
  getIconStyles,
  getColorStyles,
  getMinMaxWidthStyles,
  getInputStyles,
  getErrorStyles,
  getOptionalTextStyles,
  getInputFontSizeStyles,
  getBackgroundStyles,
  getBorderRadiusStyles,
  displayFlex,
  getInitialFontSizeStyles,
  getAbsoluteRenderBoundsSize,
  getFontFamilyStyles,
  getIconFontSize,
  getLabelFontSizeStyles,
  getTextFontSize,
  getPaddingHorizontalStyles,
  getUncheckedStyles,
} from '../baseUiLeaf';

/* ------------------------------------------------------------------ */
/*  Button                                                            */
/* ------------------------------------------------------------------ */

export async function createButtonComponent(
  componentData: ComponentData,
  state: string,
): Promise<UiComponentStyles> {
  const data: ComponentFinalUi = await getComponentTokens(componentData);

  if (componentData.componentName === 'iconButton') {
    const display = { display: 'flex' };
    const colorIconButton = getColorStyles(data, 'Default');
    const sizeIconButtonStyles = getHeightStyles(data);
    const widthIconButtonStyles = getMinMaxWidthStyles(data);
    const borderRadiusStyles = getBorderRadiusStyles(data, 'Default');
    const iconIconButtonStyle = getIconStyles(data);

    return {
      mainStyles: toCssRecord({
        ...sizeIconButtonStyles,
        ...widthIconButtonStyles,
        ...colorIconButton,
        ...borderRadiusStyles,
        ...iconIconButtonStyle,
        ...display,
      }),
      data,
    };
  }

  const fillStyles = getFillStyles(data, state);
  const sizeStyles = getHeightStyles(data);
  const fontSizeStyles = getTextFontSizeStyles(data, '1', '1');
  const textStyles = getTextStyles(data, state, 'text');
  const iconStyle = getIconStyles(data);

  return {
    mainStyles: toCssRecord({
      ...fillStyles,
      ...textStyles,
      ...sizeStyles,
      ...fontSizeStyles,
    }),
    iconStyle: toCssRecord(iconStyle),
    data,
  };
}

/* ------------------------------------------------------------------ */
/*  TextField                                                         */
/* ------------------------------------------------------------------ */

export async function createTextFieldComponent(
  componentData: ComponentData,
  state: string,
): Promise<UiComponentStyles> {
  const data: ComponentFinalUi = await getComponentTokens(componentData);

  const inputStyles = getInputStyles(data, state);
  const labelStyles = getTextStyles(data, state, 'label');
  const labelFontSize = getInputFontSizeStyles(data);
  const optionalStyles = getOptionalTextStyles(data, state);
  const errorStyles = getErrorStyles(data);
  const displayStyles = toCssRecord({ display: 'flex', flexDirection: 'column' });

  // Icon styles
  const iconStyleRaw: React.CSSProperties = {};
  const icon1StyleRaw: React.CSSProperties = {};
  if (data[state]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const stateData = data[state] as any;
    if (stateData.icon) {
      iconStyleRaw.fontSize = `${stateData.icon.fontSize ?? 0}px`;
      iconStyleRaw.color = `#${stateData.icon.color ?? '000'}`;
    }
    if (stateData.icon1) {
      icon1StyleRaw.fontSize = `${stateData.icon1.fontSize ?? 0}px`;
      icon1StyleRaw.color = `#${stateData.icon1.color ?? '000'}`;
    }
  }

  return {
    mainStyles: toCssRecord(inputStyles),
    labelStyles: toCssRecord({ ...labelStyles, ...labelFontSize }),
    optionalStyles: toCssRecord(optionalStyles),
    errorStyles: toCssRecord(errorStyles),
    displayStyles,
    iconStyle: toCssRecord(iconStyleRaw),
    icon1Style: toCssRecord(icon1StyleRaw),
    data,
  };
}

/* ------------------------------------------------------------------ */
/*  Avatar                                                            */
/* ------------------------------------------------------------------ */

export async function createAvatarComponent(
  componentData: ComponentData,
): Promise<UiComponentStyles> {
  const data: ComponentFinalUi = await getComponentTokens(componentData);

  const labelStyles = getTextStyles(data, 'Default', 'label');
  const backgroundStyles = getBackgroundStyles(data, 'Default');
  const heightStyles = getAbsoluteRenderBoundsSize(data);
  const borderRadiusStyles = getBorderRadiusStyles(data, 'Default');
  const labelFontSizeStyles = getInitialFontSizeStyles(data);
  const displayStyles = displayFlex();

  return {
    data,
    mainStyles: toCssRecord({
      ...heightStyles,
      ...displayStyles,
      ...backgroundStyles,
      ...borderRadiusStyles,
    }),
    labelStyles: toCssRecord({
      ...labelStyles,
      ...labelFontSizeStyles,
      ...displayStyles,
    }),
    sizeStyles: toCssRecord({ ...heightStyles, ...displayStyles }),
  };
}

/* ------------------------------------------------------------------ */
/*  Badge                                                             */
/* ------------------------------------------------------------------ */

export async function createBadgeComponent(
  componentData: ComponentData,
): Promise<UiComponentStyles> {
  const data: ComponentFinalUi = await getComponentTokens(componentData);

  const widthStyles = getMinMaxWidthStyles(data);
  const heightStyles = getHeightStyles(data);
  const borderRadiusStyles = getBorderRadiusStyles(data, 'Default');
  const backgroundStyles = getBackgroundStyles(data, 'Default');
  const colorStyles = getColorStyles(data, 'Default');
  const fontFamilyStyles = getFontFamilyStyles(data, 'Default', 'label');
  const iconSize = getIconFontSize(data, 'icon1');
  const fontSizeStyles = getTextFontSize(data, 'text1');
  const paddingStyles = getPaddingHorizontalStyles(data);
  const displayStyles = displayFlex();

  return {
    mainStyles: toCssRecord({
      ...widthStyles,
      ...heightStyles,
      ...borderRadiusStyles,
      ...backgroundStyles,
      ...displayStyles,
      ...paddingStyles,
    }),
    iconStyle: toCssRecord(iconSize),
    labelStyles: toCssRecord({ ...fontSizeStyles, ...fontFamilyStyles }),
    colorsStyles: toCssRecord(colorStyles),
    data,
  };
}

/* ------------------------------------------------------------------ */
/*  CheckBox                                                          */
/* ------------------------------------------------------------------ */

export async function createCheckboxComponent(
  componentData: ComponentData,
  state: string,
): Promise<UiComponentStyles> {
  const data: ComponentFinalUi = await getComponentTokens(componentData);

  const displayStyles = displayFlex();
  const labelStyles = getTextStyles(data, state, 'label');
  const borderRadiusStyles = getBorderRadiusStyles(data, state);
  const labelFontSizeStyles = getLabelFontSizeStyles(data, state);
  const uncheckedStyles = getUncheckedStyles(data);

  return {
    colorsStyles: toCssRecord(uncheckedStyles),
    labelStyles: toCssRecord({
      ...labelStyles,
      ...labelFontSizeStyles,
      ...displayStyles,
      ...borderRadiusStyles,
    }),
    data,
  };
}

/* ------------------------------------------------------------------ */
/*  Tooltip                                                           */
/* ------------------------------------------------------------------ */

export async function createTooltipComponent(
  componentData: ComponentData,
  state: string = 'Default',
): Promise<UiComponentStyles> {
  const data: ComponentFinalUi = await getComponentTokens(componentData);

  const labelStyles = getTextStyles(data, state, 'label');
  const backgroundColor = getBackgroundStyles(data, state);
  const borderRadiusStyles = getBorderRadiusStyles(data, state);
  const labelFontSizeStyles = getLabelFontSizeStyles(data, state);
  const displayStyles = { display: 'inline-block' };
  const paddingsStyles = getPaddingHorizontalStyles(data);

  return {
    mainStyles: toCssRecord({
      ...paddingsStyles,
      ...labelStyles,
      ...backgroundColor,
      ...borderRadiusStyles,
      ...labelFontSizeStyles,
    }),
    displayStyles: toCssRecord(displayStyles),
    data,
  };
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

/**
 * Converts React.CSSProperties (camelCase) into Record<string,string>
 * so the consuming components can merge / spread easily.
 */
function toCssRecord(styles: React.CSSProperties): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(styles)) {
    if (value !== undefined && value !== null) {
      result[key] = String(value);
    }
  }
  return result;
}
