/**
 * Base UI Leaf Service – style object generators from design tokens.
 * Migrated from Angular's BaseUiLeafService.
 *
 * All methods are pure functions that transform ComponentFinalUi data
 * into React-compatible inline style objects (camelCase keys).
 */
import type { ComponentFinalUi, StyleText } from '../models/components.model';
import type { IconNumber, TextType } from '../models/enums';

type StateKey = string;

/* ------------------------------------------------------------------ */
/*  Display helpers                                                   */
/* ------------------------------------------------------------------ */

export const displayInlineFlex = (): React.CSSProperties => ({ display: 'inline-flex' });
export const displayInlineBlock = (): React.CSSProperties => ({ display: 'inline-block' });
export const displayFlex = (): React.CSSProperties => ({ display: 'flex' });
export const displayBlock = (): React.CSSProperties => ({ display: 'block' });

/* ------------------------------------------------------------------ */
/*  Text                                                              */
/* ------------------------------------------------------------------ */

export function getTextStyles(
  data: ComponentFinalUi,
  state: StateKey,
  textSearch: TextType = 'text',
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const t = s?.[textSearch] as StyleText | undefined;
  return {
    fontWeight: `${t?.fontWeight ?? ''}`,
    fontFamily: `${t?.fontFamily ?? ''}`,
    color: `#${t?.color ?? '000'}`,
  };
}

export function getFontSizeStyles(
  data: ComponentFinalUi,
  state: StateKey,
  textSearch: TextType = 'text',
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const t = s?.[textSearch] as StyleText | undefined;
  return { fontSize: `${t?.fontSize ?? 0}px` };
}

export function getFontFamilyStyles(
  data: ComponentFinalUi,
  state: StateKey,
  textSearch: TextType = 'text',
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const t = s?.[textSearch] as StyleText | undefined;
  return { fontFamily: `${t?.fontFamily ?? ''}` };
}

/* ------------------------------------------------------------------ */
/*  Background                                                        */
/* ------------------------------------------------------------------ */

export function getBackgroundStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const bg = s?.backgroundColor as string | undefined;
  return {
    backgroundColor: bg === '9747ff' ? 'transparent' : `#${bg ?? 'fff'}`,
  };
}

/* ------------------------------------------------------------------ */
/*  Text font-size from children                                      */
/* ------------------------------------------------------------------ */

export function getTextFontSizeStyles(
  data: ComponentFinalUi,
  position: '0' | '1' = '1',
  secondPosition: '0' | '1' = '0',
): React.CSSProperties {
  const val =
    data?.children?.[position]?.text?.[secondPosition]?.text ??
    data?.children?.[position]?.Text?.[secondPosition]?.Text;
  return { fontSize: `${val ?? 0}px` };
}

/* ------------------------------------------------------------------ */
/*  Fill / layout                                                     */
/* ------------------------------------------------------------------ */

export function getFillStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  return {
    display: 'flex',
    borderRadius: `${s?.cornerRadius ?? 0}px`,
    paddingBottom: `${data?.paddingBottom ?? 0}px`,
    paddingTop: `${data?.paddingTop ?? 0}px`,
    paddingLeft: `${data?.paddingLeft ?? 0}px`,
    paddingRight: `${data?.paddingRight ?? 0}px`,
  };
}

/* ------------------------------------------------------------------ */
/*  Height / width                                                    */
/* ------------------------------------------------------------------ */

export function getHeightStyles(data: ComponentFinalUi): React.CSSProperties {
  return {
    minHeight: `${data?.minHeight ?? 0}px`,
    maxHeight: `${data?.maxHeight ?? 0}px`,
  };
}

export function getMinMaxWidthStyles(data: ComponentFinalUi): React.CSSProperties {
  return {
    minWidth: `${data?.minWidth ?? 0}px`,
    maxWidth: `${data?.maxWidth ?? 0}px`,
  };
}

/* ------------------------------------------------------------------ */
/*  Border                                                            */
/* ------------------------------------------------------------------ */

export function getBorderRadiusStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  return { borderRadius: `${s?.cornerRadius ?? 0}px` };
}

export function getBorderStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  return {
    border: `${s?.strokeWeight ?? 0}px solid #${s?.strokeColor ?? '000'}`,
  };
}

/* ------------------------------------------------------------------ */
/*  Color                                                             */
/* ------------------------------------------------------------------ */

export function getColorStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  return { color: `#${(s?.color as string) ?? '000'}` };
}

/* ------------------------------------------------------------------ */
/*  Paddings                                                          */
/* ------------------------------------------------------------------ */

export function getPaddingsStyles(data: ComponentFinalUi): React.CSSProperties {
  return {
    paddingBottom: `${data?.paddingBottom ?? 0}px`,
    paddingTop: `${data?.paddingTop ?? 0}px`,
    paddingLeft: `${data?.paddingLeft ?? 0}px`,
    paddingRight: `${data?.paddingRight ?? 0}px`,
  };
}

export function getPaddingHorizontalStyles(data: ComponentFinalUi): React.CSSProperties {
  return {
    paddingLeft: `${data?.paddingLeft ?? 0}px`,
    paddingRight: `${data?.paddingRight ?? 0}px`,
  };
}

/* ------------------------------------------------------------------ */
/*  Icon                                                              */
/* ------------------------------------------------------------------ */

export function getIconStyles(
  data: ComponentFinalUi,
  position: '0' | '1' = '0',
): React.CSSProperties {
  const val =
    data?.children?.[position]?.iconRegular?.[0]?.icon ??
    data?.children?.[position]?.iconSolid?.[0]?.icon;
  return { fontSize: `${val ?? 0}px` };
}

export function getIconFontSizeByState(
  data: ComponentFinalUi,
  icon: IconNumber,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const i = s?.[icon] as Record<string, unknown> | undefined;
  return { fontSize: `${i?.fontSize ?? 0}px` };
}

export function getIconColorByState(
  data: ComponentFinalUi,
  icon: IconNumber,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const i = s?.[icon] as Record<string, unknown> | undefined;
  return { color: `#${(i?.color as string) ?? '000'}` };
}

export function getIconFontSize(
  data: ComponentFinalUi,
  iconNumber: IconNumber,
): React.CSSProperties {
  const val = data?.icon?.[0]?.[iconNumber];
  return { fontSize: `${val ?? 0}px` };
}

/* ------------------------------------------------------------------ */
/*  Label font size                                                   */
/* ------------------------------------------------------------------ */

export function getLabelFontSizeStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const label = s?.label as StyleText | undefined;
  return { fontSize: `${label?.fontSize ?? 0}px` };
}

/* ------------------------------------------------------------------ */
/*  Optional / helper text                                            */
/* ------------------------------------------------------------------ */

export function getOptionalTextStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  const label = s?.label as StyleText | undefined;
  return {
    fontWeight: `${label?.optionalFontWeight ?? ''}`,
    fontFamily: `${label?.optionalFontFamily ?? ''}`,
    fontSize: `${data?.children?.[0]?.label?.[2]?.opcional ?? 0}px`,
    color: `#${label?.optionalColor ?? '000'}`,
  };
}

/* ------------------------------------------------------------------ */
/*  Input styles (TextField)                                          */
/* ------------------------------------------------------------------ */

export function getInputStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const input = s?.input as any;
  return {
    borderRadius: `${input?.cornerRadius ?? 0}px`,
    border: `${input?.strokeWeight ?? 0}px solid #${input?.strokeColor ?? '000'}`,
    paddingLeft: `${input?.paddignLeft ?? 0}px`,
    paddingRight: `${input?.paddignRight ?? 0}px`,
    minHeight: `${data?.children?.[1]?.input?.[4]?.absoluteRenderBounds?.height ?? 0}px`,
    maxHeight: `${data?.children?.[1]?.input?.[4]?.absoluteRenderBounds?.height ?? 0}px`,
    fontSize: `${data?.children?.[1]?.input?.[1]?.[' placeholderText'] ?? 0}px`,
  };
}

/* ------------------------------------------------------------------ */
/*  Error styles                                                      */
/* ------------------------------------------------------------------ */

export function getErrorStyles(data: ComponentFinalUi): React.CSSProperties {
  return {
    color: `#${data.Error?.errorMessage?.color ?? '000'}`,
    fontWeight: `${data.Error?.errorMessage?.fontWeight ?? ''}`,
    fontFamily: `${data.Error?.errorMessage?.fontFamily ?? ''}`,
    alignItems: `${data.Error?.errorMessage?.textAlignHorizontal ?? ''}`,
    justifyContent: `${data.Error?.errorMessage?.textAlignVertical ?? ''}`,
  };
}

/* ------------------------------------------------------------------ */
/*  Input font-size                                                   */
/* ------------------------------------------------------------------ */

export function getInputFontSizeStyles(data: ComponentFinalUi): React.CSSProperties {
  const val =
    data?.children?.[0]?.label?.[0]?.text ??
    data?.children?.[0]?.label?.[1]?.text;
  return { fontSize: `${val ?? 0}px` };
}

/* ------------------------------------------------------------------ */
/*  Avatar                                                            */
/* ------------------------------------------------------------------ */

export function getInitialFontSizeStyles(data: ComponentFinalUi): React.CSSProperties {
  const val =
    data?.children?.[1]?.Initials?.[1]?.Initials ??
    data?.children?.[2]?.Initials?.[1]?.Initials;
  return { fontSize: `${val ?? 0}px` };
}

export function getAbsoluteRenderBoundsSize(data: ComponentFinalUi): React.CSSProperties {
  return {
    width: `${data?.absoluteRenderBounds?.width ?? 0}px`,
    height: `${data?.absoluteRenderBounds?.height ?? 0}px`,
  };
}

export function getTextFontSize(
  data: ComponentFinalUi,
  textNumber: 'text1' | 'text2' | 'text3' | 'text4' | 'text5',
): React.CSSProperties {
  const val = data?.text?.[0]?.[textNumber];
  return { fontSize: `${val ?? 0}px` };
}

/* ------------------------------------------------------------------ */
/*  Gap                                                               */
/* ------------------------------------------------------------------ */

export function getGapStyles(
  data: ComponentFinalUi,
  state: StateKey,
): React.CSSProperties {
  const s = (data as Record<string, unknown>)[state] as Record<string, unknown> | undefined;
  return { gap: `${(s?.gap as number) ?? 0}px` };
}

/* ------------------------------------------------------------------ */
/*  Checkbox                                                          */
/* ------------------------------------------------------------------ */

export function getUncheckedStyles(data: ComponentFinalUi): React.CSSProperties {
  return {
    backgroundColor: `#${data.unchecked?.backgroundColor ?? 'ffffff'}`,
    borderColor: `#${data.unchecked?.strokes?.color ?? '000000'}`,
  };
}
