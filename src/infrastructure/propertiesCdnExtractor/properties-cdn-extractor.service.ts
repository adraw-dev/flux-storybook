/**
 * Properties CDN Extractor Service.
 * Migrated from Angular's PropertiesCdnExtractorService.
 *
 * Responsible for filtering raw CDN JSON data by mode, style, color, size,
 * and extracting per-state token values for each component type.
 */
import { buttonStates, checkboxStates, textFieldStates } from '@/utils/states';
import type { ComponentFinalUi } from '../models/components.model';
import type { ComponentData } from '../models/shared.model';

/* ------------------------------------------------------------------ */
/*  Generic filters                                                   */
/* ------------------------------------------------------------------ */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByMode(jsonData: any, componentData: ComponentData) {
  return jsonData[componentData.componentName]?.[componentData.mode];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByStyle(jsonData: any, componentData: ComponentData) {
  return jsonData[componentData.style];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByColor(jsonData: any, componentData: ComponentData) {
  if (componentData.color != null) {
    return jsonData[componentData.color];
  }
  return undefined;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterBySize(jsonData: any, componentData: ComponentData) {
  return jsonData[componentData.componentName]?.['Size']?.[componentData.size];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByBase(jsonData: any, componentData: ComponentData) {
  return jsonData[`.${componentData.componentName}Base`]?.[componentData.mode];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByStyleAndMode(jsonData: any, componentData: ComponentData) {
  return jsonData[componentData.componentName]?.[componentData.style]?.[componentData.mode];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByComponentName(jsonData: any, componentData: ComponentData) {
  return jsonData[componentData.componentName];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByComponentNameAndStyle(jsonData: any, componentData: ComponentData) {
  return jsonData[componentData.componentName]?.[componentData.style];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function resolveButtonSubState(componentData: ComponentData, state: string): 'Off' | 'On' {
  const isActiveState =
    componentData.state === 'Active' &&
    (state === 'Default' || state === 'Hover');

  return isActiveState ? 'On' : 'Off';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function resolveStateToken(
  stateCollection: any,
  state: string,
  preferredSubState: 'Off' | 'On',
) {
  const stateData = stateCollection?.[state];

  if (!stateData) {
    return null;
  }

  const hasNestedSubState =
    typeof stateData === 'object' &&
    stateData !== null &&
    ('Off' in stateData || 'On' in stateData);

  if (!hasNestedSubState) {
    return stateData;
  }

  return stateData[preferredSubState] ?? stateData.Off ?? stateData.On ?? null;
}

/* ------------------------------------------------------------------ */
/*  Specific component extractors                                     */
/* ------------------------------------------------------------------ */

/**
 * Extracts per-state style values for the common Button component.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesButtonJson(
  jsonData: any,
  componentData: ComponentData,
): Record<string, any> {
  const states = buttonStates;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return states.reduce((acc: Record<string, any>, state) => {
    const preferredSubState = resolveButtonSubState(componentData, state);
    const stateData = resolveStateToken(jsonData, state, preferredSubState);

    if (stateData) {
      acc[state] = {
        cornerRadius: stateData.cornerRadius ?? null,
        strokeWeight: stateData.strokeWeight ?? null,
        backgroundColor: stateData.backgroundColor ?? null,
        itemSpacing: stateData.itemSpacing ?? null,
        opacity: stateData.fills?.[1]?.opacity ?? stateData.opacity ?? null,
        text: {
          fontWeight: stateData.children?.[1]?.style?.fontWeight ?? null,
          textAlignHorizontal:
            stateData.children?.[1]?.style?.textAlignHorizontal ?? null,
          textAlignVertical:
            stateData.children?.[1]?.style?.textAlignVertical ?? null,
          color: stateData.children?.[1]?.fills?.[0]?.color ?? null,
          fontFamily: stateData.children?.[1]?.style?.fontFamily ?? null,
        },
        strokes: {
          color: stateData.strokes?.[0]?.color ?? null,
        },
      };
    }
    return acc;
  }, {});
}

/**
 * Extracts per-state style values for the IconButton component.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesIconButtonJson(
  jsonData: any,
  componentData: ComponentData,
): Record<string, any> {
  const states = buttonStates;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return states.reduce((acc: Record<string, any>, state) => {
    const isActiveState =
      componentData.state === 'Active' &&
      (state === 'Default' || state === 'Hover');
    const subState = isActiveState ? 'On' : 'Off';
    const stateData = jsonData?.[state]?.[subState];
    if (stateData) {
      acc[state] = {
        cornerRadius: stateData.cornerRadius ?? null,
        strokeWeight: stateData.strokeWeight ?? null,
        backgroundColor: stateData.backgroundColor ?? null,
        opacity: stateData.opacity ?? null,
        color:
          stateData.children?.[0]?.children?.[0]?.fills?.[0]?.color ?? null,
        strokes: {
          color: stateData.strokes?.[0]?.color ?? null,
        },
      };
    }
    return acc;
  }, {});
}

/**
 * Extracts per-state style values for the TextField component.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesTextFieldJson(jsonData: any): Record<string, any> {
  const states = textFieldStates;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return states.reduce((acc: Record<string, any>, state) => {
    const stateData = jsonData ? jsonData[state] : null;
    if (stateData) {
      acc[state] = {
        backgroundColor: stateData.backgroundColor ?? null,
        strokeWeight: stateData.strokeWeight ?? null,
        label: {
          color:
            stateData.children?.[0]?.children?.[0]?.fills?.[0]?.color ?? null,
          textAlignHorizontal:
            stateData.children?.[0]?.children?.[0]?.style
              ?.textAlignHorizontal ?? null,
          textAlignVertical:
            stateData.children?.[0]?.children?.[0]?.style?.textAlignVertical ??
            null,
          fontFamily:
            stateData.children?.[0]?.children?.[0]?.style?.fontFamily ?? null,
          fontWeight:
            stateData.children?.[0]?.children?.[0]?.style?.fontWeight ?? null,
          optionalFontFamily:
            stateData.children?.[0]?.children?.[1]?.style?.fontFamily ?? null,
          optionalFontWeight:
            stateData.children?.[0]?.children?.[1]?.style?.fontWeight ?? null,
          optionalColor:
            stateData.children?.[0]?.children?.[1]?.fills?.[0]?.color ?? null,
        },
        input: {
          backgroundColor: stateData.children?.[1]?.backgroundColor ?? null,
          cornerRadius: stateData.children?.[1]?.cornerRadius ?? null,
          strokeWeight: stateData.children?.[1]?.strokeWeight ?? null,
          paddignLeft: stateData.children?.[1]?.paddingLeft ?? null,
          paddignRight: stateData.children?.[1]?.paddingRight ?? null,
          strokeColor: stateData.children?.[1]?.strokes?.[0]?.color ?? null,
        },
        helper: {
          color:
            stateData.children?.[2]?.children?.[0]?.fills?.[0]?.color ?? null,
          textAlignHorizontal:
            stateData.children?.[2]?.children?.[0]?.style
              ?.textAlignHorizontal ?? null,
          textAlignVertical:
            stateData.children?.[2]?.children?.[0]?.style?.textAlignVertical ??
            null,
          fontFamily:
            stateData.children?.[2]?.children?.[0]?.style?.fontFamily ?? null,
          fontWeight:
            stateData.children?.[2]?.children?.[0]?.style?.fontWeight ?? null,
        },
        errorMessage: {
          color:
            stateData.children?.[2]?.children?.[1]?.fills?.[0]?.color ?? null,
          textAlignHorizontal:
            stateData.children?.[2]?.children?.[1]?.style
              ?.textAlignHorizontal ?? null,
          textAlignVertical:
            stateData.children?.[2]?.children?.[1]?.style?.textAlignVertical ??
            null,
          fontFamily:
            stateData.children?.[2]?.children?.[1]?.style?.fontFamily ?? null,
          fontWeight:
            stateData.children?.[2]?.children?.[1]?.style?.fontWeight ?? null,
        },
        icon: {
          color:
            stateData.children?.[1]?.children?.[0]?.children?.[0]
              ?.children?.[0]?.children?.[0]?.fills?.[0]?.color ?? null,
          fontSize:
            stateData.children?.[1]?.children?.[0]?.children?.[0]
              ?.children?.[0]?.children?.[0]?.style?.fontSize ?? null,
        },
        icon1: {
          color:
            stateData.children?.[1]?.children?.[1]?.children?.[0]
              ?.children?.[0]?.fills?.[0]?.color ?? null,
          fontSize:
            stateData.children?.[1]?.children?.[1]?.children?.[0]
              ?.children?.[0]?.style?.fontSize ?? null,
        },
      };
    }
    return acc;
  }, {});
}

/**
 * Extracts style values for the Avatar component.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesAvatarJson(jsonData: any): Record<string, any> {
  return {
    Default: {
      backgroundColor: jsonData?.children?.[0]?.fills?.[0]?.color ?? null,
      cornerRadius:
        jsonData?.children?.[0]?.children?.[0]?.cornerRadius ?? null,
      label: {
        color: jsonData?.children?.[1]?.fills?.[0]?.color ?? null,
        fontFamily: jsonData?.children?.[1]?.style?.fontFamily ?? null,
        fontWeight: jsonData?.children?.[1]?.style?.fontWeight ?? null,
        textAlignHorizontal:
          jsonData?.children?.[1]?.style?.textAlignHorizontal ?? null,
        textAlignVertical:
          jsonData?.children?.[1]?.style?.textAlignVertical ?? null,
      },
    },
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesSizeBadgeJson(
  jsonData: any,
  componentData: ComponentData,
): Record<string, any> {
  let maxHeight: number | null;
  let maxWidth: number | null;
  let paddingLeft: number | null;
  let paddingRight: number | null;
  let text1: number | null = null;
  let icon1: number | null = null;

  if (componentData.mode === 'Number' && componentData.size !== 'XXS') {
    maxHeight = jsonData.children?.[0]?.number?.number?.[1]?.maxHeight ?? null;
    maxWidth = jsonData.children?.[0]?.number?.number?.[1]?.maxWidth ?? null;
    paddingLeft = jsonData.children?.[0]?.number?.number?.[1]?.paddingLeft ?? null;
    paddingRight = jsonData.children?.[0]?.number?.number?.[1]?.paddingRight ?? null;
    text1 = jsonData.children?.[0]?.number?.number?.[1]?.number ?? null;
  } else if (componentData.mode === 'Text' && componentData.size !== 'XXS') {
    maxHeight = jsonData.children?.[0]?.Example?.Example?.[1]?.maxHeight ?? null;
    maxWidth = jsonData.children?.[0]?.Example?.Example?.[1]?.maxWidth ?? null;
    paddingLeft = jsonData.children?.[0]?.Example?.Example?.[1]?.paddingLeft ?? null;
    paddingRight = jsonData.children?.[0]?.Example?.Example?.[1]?.paddingRight ?? null;
    text1 = jsonData.children?.[0]?.Example?.Example?.[1]?.Example ?? null;
  } else {
    maxHeight = jsonData.maxHeight ?? null;
    maxWidth = jsonData.maxWidth ?? null;
    paddingLeft = jsonData.paddingLeft ?? null;
    paddingRight = jsonData.paddingRight ?? null;
    icon1 = jsonData.children?.[0]?.iconRegular?.iconRegular?.[0]?.icon ?? null;
  }

  return {
    minHeight: jsonData.minHeight ?? null,
    minWidth: jsonData.minWidth ?? null,
    paddingLeft,
    paddingRight,
    maxHeight,
    maxWidth,
    text: [{ text1 }],
    icon: [{ icon1 }],
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesBadgeJson(jsonData: any): Record<string, any> {
  return {
    Default: {
      backgroundColor: jsonData?.backgroundColor ?? null,
      cornerRadius: jsonData?.cornerRadius ?? null,
      color:
        jsonData?.children?.[0]?.fills?.[0]?.color ??
        jsonData?.children?.[0]?.children?.[0]?.fills?.[0]?.color ??
        null,
      label: {
        fontFamily: jsonData?.children?.[0]?.style?.fontFamily ?? null,
        fontWeight: jsonData?.children?.[0]?.style?.fontWeight ?? null,
        textAlignHorizontal:
          jsonData?.children?.[0]?.style?.textAlignHorizontal ?? null,
        textAlignVertical:
          jsonData?.children?.[0]?.style?.textAlignVertical ?? null,
      },
    },
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterByColorCheckBox(jsonData: any) {
  return {
    unchecked: {
      backgroundColor:
        jsonData?.['Icon + label']?.Default?.Uncheck?.children?.[0]?.children?.[0]
          ?.fills?.[0]?.color ?? null,
      strokes: {
        color:
          jsonData?.['Icon + label']?.Default?.Uncheck?.children?.[0]?.children?.[0]
            ?.strokes?.[0]?.color ?? null,
      },
    },
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesCheckBoxJson(jsonData: any): Record<string, any> {
  return checkboxStates.reduce((acc: Record<string, any>, state) => {
    const stateData = jsonData?.['Icon + label']?.[state]?.Check;

    if (stateData) {
      acc[state] = {
        label: {
          color:
            stateData.children?.[2]?.children?.[0]?.fills?.[0]?.color ?? null,
          fontFamily:
            stateData.children?.[2]?.children?.[0]?.style?.fontFamily ?? null,
          fontWeight:
            stateData.children?.[2]?.children?.[0]?.style?.fontWeight ?? null,
          textAlignVertical:
            stateData.children?.[2]?.children?.[0]?.style?.textAlignVertical ?? null,
          textAlignHorizontal:
            stateData.children?.[2]?.children?.[0]?.style?.textAlignHorizontal ?? null,
          fontSize:
            stateData.children?.[2]?.children?.[0]?.style?.fontSize ?? null,
        },
        strokes: {
          color:
            stateData.children?.[0]?.children?.[0]?.fills?.[0]?.color ?? null,
        },
        backgroundColor: stateData.children?.[0]?.strokes?.[0]?.color ?? null,
        strokeWeight:
          stateData.children?.[0]?.children?.[0]?.strokeWeight ?? null,
        cornerRadius:
          stateData.children?.[0]?.children?.[0]?.cornerRadius ?? null,
      };
    }

    return acc;
  }, {});
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterTooltipBase(jsonData: any, componentData: ComponentData) {
  return jsonData?.None?.[componentData.style];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractValuesTooltipJson(jsonData: any): Record<string, any> {
  return {
    Default: {
      backgroundColor: jsonData?.children?.[0]?.backgroundColor ?? null,
      strokeWeight: jsonData?.children?.[0]?.strokeWeight ?? null,
      cornerRadius: jsonData?.children?.[0]?.cornerRadius ?? null,
      paddingLeft: jsonData?.children?.[0]?.paddingLeft ?? null,
      paddingRight: jsonData?.children?.[0]?.paddingRight ?? null,
      label: {
        fontFamily:
          jsonData?.children?.[0]?.children?.[0]?.style?.fontFamily ?? null,
        fontWeight:
          jsonData?.children?.[0]?.children?.[0]?.style?.fontWeight ?? null,
        color:
          jsonData?.children?.[0]?.children?.[0]?.fills?.[0]?.color ?? null,
        fontSize:
          jsonData?.children?.[0]?.children?.[0]?.style?.fontSize ?? null,
        textAlignHorizontal:
          jsonData?.children?.[0]?.children?.[0]?.style?.textAlignHorizontal ?? null,
        textAlignVertical:
          jsonData?.children?.[0]?.children?.[0]?.style?.textAlignVertical ?? null,
      },
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Choose filter dispatcher (atom-level)                             */
/* ------------------------------------------------------------------ */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildCommonButtonComponent(jsonData: any, componentData: ComponentData) {
  const modeData = filterByMode(jsonData, componentData);
  if (!modeData) return null;

  const styleData = filterByStyle(modeData, componentData);
  if (!styleData) return null;

  const sizeData = filterBySize(jsonData, componentData);
  const extracted = extractValuesButtonJson(styleData, componentData);
  return { ...extracted, ...sizeData } as ComponentFinalUi;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildIconButtonComponent(jsonData: any, componentData: ComponentData) {
  const sizeData = filterBySize(jsonData, componentData);
  const modeData = filterByMode(jsonData, componentData);
  if (!modeData) return null;

  const styleData = filterByStyle(modeData, componentData);
  if (!styleData) return null;

  const extracted = extractValuesIconButtonJson(styleData, componentData);
  return { ...sizeData, ...extracted } as ComponentFinalUi;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildTextFieldComponent(jsonData: any, componentData: ComponentData) {
  const modeData = filterByMode(jsonData, componentData);
  if (!modeData) return null;

  const sizeData = filterBySize(jsonData, componentData);
  const extracted = extractValuesTextFieldJson(modeData);
  return { ...extracted, ...sizeData } as ComponentFinalUi;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildAvatarComponent(jsonData: any, componentData: ComponentData) {
  const sizeData = filterBySize(jsonData, componentData);
  const modeData = filterByMode(jsonData, componentData);
  if (!modeData) return null;

  const styleData = filterByStyle(modeData, componentData);
  if (!styleData) return null;

  const extracted = extractValuesAvatarJson(styleData);
  return { ...sizeData, ...extracted } as ComponentFinalUi;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildCheckboxComponent(jsonData: any, componentData: ComponentData) {
  const modeData = filterByMode(jsonData, componentData);
  if (!modeData) return null;

  const extracted = extractValuesCheckBoxJson(modeData);
  const uncheckedColors = filterByColorCheckBox(modeData);
  return { ...extracted, ...uncheckedColors } as ComponentFinalUi;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildBadgeComponent(jsonData: any, componentData: ComponentData) {
  const sizeData = filterBySize(jsonData, componentData);
  if (!sizeData) return null;

  const extractedSize = extractValuesSizeBadgeJson(sizeData, componentData);
  const modeData = filterByMode(jsonData, componentData);
  if (!modeData) return null;

  const styleData = filterByStyle(modeData, componentData);
  if (!styleData) return null;

  const extracted = extractValuesBadgeJson(styleData);
  return { ...sizeData, ...extractedSize, ...extracted } as ComponentFinalUi;
}

const atomFilterMap: Record<
  string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (jsonData: any, componentData: ComponentData) => ComponentFinalUi | null
> = {
  commonButton: buildCommonButtonComponent,
  iconButton: buildIconButtonComponent,
  textField: buildTextFieldComponent,
  avatar: buildAvatarComponent,
  checkbox: buildCheckboxComponent,
  Badge: buildBadgeComponent,
};

/**
 * Dispatches the right filter + extract pipeline for a given atom component.
 * This mirrors Angular's `chooseSpecificFilter` method.
 */
export function chooseSpecificFilter(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  jsonData: any,
  componentData: ComponentData,
): ComponentFinalUi | null {
  return atomFilterMap[componentData.componentName]?.(jsonData, componentData) ?? null;
}
