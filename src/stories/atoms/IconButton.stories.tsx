import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from '@/components/atoms/icon-button';

const meta: Meta<typeof IconButton> = {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'Clase FontAwesome del ícono (ej: fa-solid fa-heart)',
    },
    variant: {
      control: 'select',
      options: ['Primary', 'Secondary', 'Tertiary', 'Destruction', 'Destruction ghost', 'Ghost'],
      description: 'Estilo visual del botón',
    },
    size: {
      control: 'select',
      options: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      description: 'Tamaño del botón de ícono',
    },
    mode: {
      control: 'select',
      options: ['Light blue', 'Light green', 'Dark green', 'Dark blue'],
      description: 'Tema de color',
      defaultValue: 'Light green',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Deshabilita el botón',
    },
    isActive: {
      control: 'boolean',
      description: 'Estado activo del botón',
    },
    showTooltip: {
      control: 'boolean',
      description: 'Muestra tooltip',
    },
    tooltipText: {
      control: 'text',
      description: 'Texto del tooltip',
    },
    hasBadge: {
      control: 'boolean',
      description: 'Muestra un badge en el botón',
    },
    badgeNumber: {
      control: 'text',
      description: 'Número del badge',
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    icon: 'fa-solid fa-heart',
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
  },
};

export const Secondary: Story = {
  args: {
    icon: 'fa-solid fa-star',
    variant: 'Secondary',
    size: 'M',
    mode: 'Light green',
  },
};

export const Tertiary: Story = {
  args: {
    icon: 'fa-solid fa-bell',
    variant: 'Tertiary',
    size: 'M',
    mode: 'Light green',
  },
};

export const Ghost: Story = {
  args: {
    icon: 'fa-solid fa-share',
    variant: 'Ghost',
    size: 'M',
    mode: 'Light green',
  },
};

export const Destruction: Story = {
  args: {
    icon: 'fa-solid fa-trash',
    variant: 'Destruction',
    size: 'M',
    mode: 'Light green',
  },
};

export const Deshabilitado: Story = {
  name: 'Deshabilitado',
  args: {
    icon: 'fa-solid fa-heart',
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    isDisabled: true,
  },
};

export const Activo: Story = {
  name: 'Activo',
  args: {
    icon: 'fa-solid fa-bookmark',
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    isActive: true,
  },
};

export const ConTooltip: Story = {
  name: 'Con tooltip',
  args: {
    icon: 'fa-solid fa-info',
    variant: 'Secondary',
    size: 'M',
    mode: 'Light green',
    showTooltip: true,
    tooltipText: 'Más información',
  },
};

export const ConBadge: Story = {
  name: 'Con badge',
  args: {
    icon: 'fa-solid fa-bell',
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    hasBadge: true,
    badgeNumber: '3',
  },
};

export const TamanioXXS: Story = {
  name: 'Tamaño XXS',
  args: {
    icon: 'fa-solid fa-plus',
    variant: 'Primary',
    size: 'XXS',
    mode: 'Light green',
  },
};

export const TamanioXXL: Story = {
  name: 'Tamaño XXL',
  args: {
    icon: 'fa-solid fa-plus',
    variant: 'Primary',
    size: 'XXL',
    mode: 'Light green',
  },
};

export const ModoLightBlue: Story = {
  name: 'Modo Light blue',
  args: {
    icon: 'fa-solid fa-check',
    variant: 'Primary',
    size: 'M',
    mode: 'Light blue',
  },
};
