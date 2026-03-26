/**
 * Enums and type aliases migrated from Angular's shared.model.ts
 * Used across the entire design system for component API contracts.
 */

export enum State {
  Default = 'Default',
  Hover = 'Hover',
  Pressed = 'Pressed',
  Focus = 'Focus',
  Error = 'Error',
  Active = 'Active',
  Disabled = 'Disabled',
  Header = 'Header',
}

export enum Style {
  Primary = 'Primary',
  Secondary = 'Secondary',
  Tertiary = 'Tertiary',
  Destruction = 'Destruction',
  DestructionGhost = 'Destruction ghost',
  Ghost = 'Ghost',
}

export enum Mode {
  LightGreen = 'Light green',
  LightBlue = 'Light blue',
  DarkGreen = 'Dark green',
  DarkBlue = 'Dark blue',
}

export enum Size {
  XXS = 'XXS',
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  XL = 'XL',
  XXL = 'XXL',
}

export type TooltipPosition =
  | 'top'
  | 'top-left'
  | 'top-right'
  | 'top-none'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-none'
  | 'left'
  | 'left-top'
  | 'left-bottom'
  | 'left-none'
  | 'right'
  | 'right-top'
  | 'right-bottom'
  | 'right-none';

export type ButtonCardColor =
  | 'Green grey'
  | 'Blue grey'
  | 'Blue'
  | 'Green'
  | 'Red'
  | 'Yellow'
  | 'Turquoise'
  | 'Violet'
  | 'Orange';

export type ChipColor =
  | 'Blue light'
  | 'Blue brand'
  | 'Blue grey'
  | 'Green light'
  | 'Green brand'
  | 'Green grey'
  | 'Red'
  | 'Orange'
  | 'Yellow'
  | 'Turquoise'
  | 'Violet';

export type TextType =
  | 'text'
  | 'label'
  | 'errorMessage'
  | 'helper'
  | 'counter'
  | 'title';

export type TextNumber = 'text1' | 'text2' | 'text3' | 'text4' | 'text5';

export type IconNumber =
  | 'icon'
  | 'icon1'
  | 'icon2'
  | 'icon3'
  | 'icon4'
  | 'icon5';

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

export type LinkType =
  | 'Inside'
  | 'Local'
  | 'Outside'
  | 'Email'
  | 'Download'
  | 'Subtle';

export type CoachMarkPosition =
  | 'top'
  | 'top-left'
  | 'top-right'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right';
