import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// SVG inline como data URI para el logo "FLUX"
const fluxLogo = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="28" viewBox="0 0 80 28">
  <text
    x="4"
    y="21"
    font-family="'Red Hat Display', Arial, sans-serif"
    font-weight="700"
    font-size="22"
    fill="#0155e7"
    letter-spacing="2"
  >FLUX</text>
</svg>
`)}`;

const fluxTheme = create({
  base: 'light',

  // Branding
  brandTitle: 'FLUX Design System',
  brandImage: fluxLogo,
  brandUrl: '/',
  brandTarget: '_self',

  // Paleta Light blue
  colorPrimary: '#0155e7',
  colorSecondary: '#0155e7',

  // UI general
  appBg: '#f0f4ff',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#c1c3c7',
  appBorderRadius: 8,

  // Tipografía
  fontBase: '"Red Hat Display", system-ui, sans-serif',
  fontCode: 'monospace',

  // Texto
  textColor: '#1a1a2e',
  textInverseColor: '#ffffff',
  textMutedColor: '#6b7280',

  // Toolbar
  barTextColor: '#6b7280',
  barHoverColor: '#0155e7',
  barSelectedColor: '#0155e7',
  barBg: '#ffffff',

  // Inputs
  inputBg: '#ffffff',
  inputBorder: '#c1c3c7',
  inputTextColor: '#1a1a2e',
  inputBorderRadius: 6,

  // Botones
  buttonBg: '#0155e7',
  buttonBorder: '#0155e7',
});

addons.setConfig({
  theme: fluxTheme,
});
