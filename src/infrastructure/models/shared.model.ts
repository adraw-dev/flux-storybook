import type { ComponentFinalUi } from './components.model';

/**
 * Data required to request a specific component variant from the CDN.
 * Migrated from Angular's ComponentData interface.
 */
export interface ComponentData {
  component: string;
  componentName: string;
  elementType?: string;
  mode: string;
  state: string;
  style: string;
  color?: string;
  size: string;
}

/**
 * Style map produced by the UiComponentEditor after extracting tokens.
 * Keys represent logical style buckets consumed by React components.
 */
export interface UiComponentStyles {
  mainStyles?: Record<string, string>;
  sizeStyles?: Record<string, string>;
  sliderStyles?: Record<string, string>;
  colorsStyles?: Record<string, string>;
  displayStyles?: Record<string, string>;
  labelStyles?: Record<string, string>;
  helperStyles?: Record<string, string>;
  textStyles?: Record<string, string>;
  titleStyles?: Record<string, string>;
  headerStyles?: Record<string, string>;
  descriptionStyles?: Record<string, string>;
  dateStyles?: Record<string, string>;
  dateIconStyles?: Record<string, string>;
  timeStyles?: Record<string, string>;
  timeIconStyles?: Record<string, string>;
  optionalStyles?: Record<string, string>;
  counterStyles?: Record<string, string>;
  containerStyles?: Record<string, string>;
  sectionStyles?: Record<string, string>;
  errorStyles?: Record<string, string>;
  iconStyle?: Record<string, string>;
  icon1Style?: Record<string, string>;
  icon2Style?: Record<string, string>;
  icon3Style?: Record<string, string>;
  icon4Style?: Record<string, string>;
  icon5Style?: Record<string, string>;
  data?: ComponentFinalUi;
}
