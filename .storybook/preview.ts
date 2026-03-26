/// <reference types="vite/client" />
import type { Preview } from '@storybook/react-vite';
import { create } from 'storybook/theming';
import '../src/styles/global.css';

const fluxDocsTheme = create({
  base: 'light',
  brandTitle: 'FLUX Design System',
  colorPrimary: '#0155e7',
  colorSecondary: '#0155e7',
  appBg: '#f0f4ff',
  appContentBg: '#ffffff',
  appBorderColor: '#c1c3c7',
  fontBase: '"Red Hat Display", system-ui, sans-serif',
  textColor: '#1a1a2e',
  barSelectedColor: '#0155e7',
  barBg: '#ffffff',
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'gray', value: '#f5f5f5' },
        { name: 'dark', value: '#1a1a2e' },
      ],
    },
    docs: {
      toc: true,
      theme: fluxDocsTheme,
    },
  },
};

export default preview;