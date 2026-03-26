// ─── Public API ──────────────────────────────────────────────────────────────
// This is the single entry point consumed by npm package users.
// Only export what is part of the stable public surface.

// Components
export * from './components';

// Hooks
export { useDesignTokens } from './hooks';

// Config utilities
export { getAppSettings, appSettings, appSettingsDev } from './config';
export type { AppSettings } from './config';

// Infrastructure types / models (public contracts, not implementation details)
// BadgeColor is intentionally omitted here – already exported via './components'
export {
  State,
  Style,
  Mode,
  Size,
  type TooltipPosition,
  type ButtonCardColor,
  type ChipColor,
  type TextType,
  type TextNumber,
  type IconNumber,
  type LinkType,
  type CoachMarkPosition,
} from './infrastructure/models/enums';
export type { ComponentData, UiComponentStyles } from './infrastructure/models/shared.model';
export type { ComponentFinalUi } from './infrastructure/models/components.model';
