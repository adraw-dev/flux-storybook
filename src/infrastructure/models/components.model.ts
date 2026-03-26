/**
 * Figma-originated token models.
 * Migrated from Angular's components.model.ts.
 *
 * These interfaces describe the shape of JSON data coming from the CDN
 * (which itself is an extraction from the Figma design tokens).
 */

/* ------------------------------------------------------------------ */
/*  Raw CDN response                                                  */
/* ------------------------------------------------------------------ */

export interface ResponseCdnComponent {
  [key: string]: {
    [key: string]: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      [key: string]: DataToken[] | SizeData | any;
    };
  };
}

export interface DataToken {
  name: string;
  cornerRadius: number | null;
  strokeWeight: number | null;
  backgroundColor: string | null;
  itemSpacing: number | null;
  color: string | null;
  background: [{ color: string | null }];
  children: [
    { children: [{ style: StyleText }] },
    { style: StyleText; fills: [{ color: string | null }] },
  ];
  strokes: [{ color: string | null }];
}

/* ------------------------------------------------------------------ */
/*  Style text                                                        */
/* ------------------------------------------------------------------ */

export interface StyleText {
  fontSize?: number | null;
  fontFamily?: string | null;
  fontWeight?: number | null;
  textAlignHorizontal?: string | null;
  textAlignVertical?: string | null;
  color?: string | null;
  optionalFontFamily?: string | null;
  optionalFontWeight?: number | null;
  optionalColor?: string | null;
  paddingLeft?: number | null;
}

/* ------------------------------------------------------------------ */
/*  Size data                                                         */
/* ------------------------------------------------------------------ */

export interface SizeData {
  minHeight: number | null;
  maxHeight: number | null;
  paddingBottom: number | null;
  paddingLeft: number | null;
  paddingRight: number | null;
  paddingTop: number | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children: any;
}

/* ------------------------------------------------------------------ */
/*  Icon style                                                        */
/* ------------------------------------------------------------------ */

export interface IconStyle {
  fontSize?: number | null;
  color?: string | null;
  paddingLeft?: number | null;
  paddingRight?: number | null;
}

/* ------------------------------------------------------------------ */
/*  Container style                                                   */
/* ------------------------------------------------------------------ */

export interface ContainerStyle {
  backgroundColor?: string | null;
  cornerRadius?: number | null;
  strokeWeight?: number | null;
  strokeColor?: string | null;
  paddingTop?: number | null;
  paddingBottom?: number | null;
  paddingLeft?: number | null;
  paddingRight?: number | null;
  minHeight?: number | null;
  maxHeight?: number | null;
  height?: number | null;
  width?: number | null;
}

/* ------------------------------------------------------------------ */
/*  Component first token (per-state data)                            */
/* ------------------------------------------------------------------ */

export interface ComponentFirstToken {
  cornerRadius?: number | null;
  cornerRadiusTopLeft?: number | null;
  cornerRadiusTopRight?: number | null;
  cornerRadiusBottomLeft?: number | null;
  cornerRadiusBottomRight?: number | null;
  strokeWeight?: number | null;
  strokeColor?: string | null;
  backgroundColor?: string | null;
  lineColor?: string | null;
  gap?: number | null;
  color?: string | null;
  activeColor?: string | null;
  inactiveColor?: string | null;
  itemSpacing?: number | null;
  paddingBottom?: number | null;
  paddingLeft?: number | null;
  paddingRight?: number | null;
  paddingTop?: number | null;
  text?: StyleText;
  title?: StyleText;
  label?: StyleText;
  helper?: StyleText;
  counter?: StyleText;
  errorMessage?: StyleText;
  minHeight?: number | null;
  maxHeight?: number | null;
  minWidth?: number | null;
  maxWidth?: number | null;
  height?: number | null;
  width?: number | null;
  opacity?: number | null;
  icon?: IconStyle;
  icon1?: IconStyle;
  icon2?: IconStyle;
  icon3?: IconStyle;
  icon4?: IconStyle;
  icon5?: IconStyle;
  input?: {
    backgroundColor?: string | null;
    cornerRadius?: number | null;
    strokeWeight?: number | null;
    paddignLeft?: number | null;
    paddignRight?: number | null;
    strokeColor?: string | null;
  };
  radio?: {
    widthOuter?: number | null;
    heightOuter?: number | null;
    widthInner?: number | null;
    heightInner?: number | null;
  };
  checkbox?: {
    backgroundColor?: string | null;
  };
  strokes?: {
    color?: string | null;
  };
  thumb?: {
    color?: string | null;
    cornerRadius?: number | null;
  };
  dot?: {
    opacity?: number | null;
    activeColor?: string | null;
    inactiveColor?: string | null;
    heightActive?: number | null;
    heightInactive?: number | null;
    widthActive?: number | null;
    widthInactive?: number | null;
    strokeColorActive?: string | null;
    strokeColorInactive?: string | null;
  };
  slider?: {
    height?: number | null;
    width?: number | null;
    backgroundColor?: string | null;
    cornerRadiusTopLeft?: number | null;
    cornerRadiusTopRight?: number | null;
    cornerRadiusBottomLeft?: number | null;
    cornerRadiusBottomRight?: number | null;
    paddingLeft?: number | null;
    paddingRight?: number | null;
  };
  container?: ContainerStyle;
  section?: ContainerStyle;
}

/* ------------------------------------------------------------------ */
/*  ComponentFinalUi – aggregated token data per component variant    */
/* ------------------------------------------------------------------ */

export interface ComponentFinalUi {
  Default?: ComponentFirstToken;
  Hover?: ComponentFirstToken;
  Pressed?: ComponentFirstToken;
  Focus?: ComponentFirstToken;
  Focused?: ComponentFirstToken;
  Error?: ComponentFirstToken;
  Active?: ComponentFirstToken;
  ActiveHover?: ComponentFirstToken;
  ActivePressed?: ComponentFirstToken;
  Disabled?: ComponentFirstToken;
  Drag?: ComponentFirstToken;
  Visited?: ComponentFirstToken;
  Select?: ComponentFirstToken;
  Selected?: ComponentFirstToken;
  unchecked?: ComponentFirstToken;
  Filled?: ComponentFirstToken;
  Unactive?: ComponentFirstToken;
  Header?: ComponentFirstToken;
  minHeight?: number | null;
  maxHeight?: number | null;
  minWidth?: number | null;
  maxWidth?: number | null;
  width?: number | null;
  height?: number | null;
  paddingBottom?: number | null;
  paddingLeft?: number | null;
  paddingRight?: number | null;
  paddingTop?: number | null;
  colorOff?: string | null;
  colorOn?: string | null;
  dotColor?: string | null;
  rangeColor?: string | null;
  backgroundColor?: string | null;
  cornerRadius?: number | null;
  strokeWeight?: number | null;
  strokeColor?: string | null;
  gap?: number | null;
  itemSpacing?: number | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  text?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  description?: any;
  container?: ContainerStyle;
  absoluteRenderBounds?: {
    width: number | null;
    height: number | null;
  };
  [key: string]: ComponentFirstToken | number | string | null | undefined | ContainerStyle | object;
}

/* ------------------------------------------------------------------ */
/*  Description (for organism-level tokens)                           */
/* ------------------------------------------------------------------ */

export interface Description {
  fontSize?: number | null;
  date: {
    fontSize?: number | null;
    fontSizeIcon?: number | null;
  };
  time: {
    fontSize?: number | null;
    fontSizeIcon?: number | null;
  };
}
