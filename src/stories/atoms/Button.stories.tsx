import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['Primary', 'Secondary', 'Tertiary', 'Destruction', 'Destruction ghost', 'Ghost'],
      description: 'Estilo visual del botón',
    },
    size: {
      control: 'select',
      options: ['XS', 'S', 'M', 'L'],
      description: 'Tamaño del botón',
    },
    mode: {
      control: 'select',
      options: ['Light blue', 'Light green', 'Dark green', 'Dark blue'],
      description: 'Tema de color del botón',
      defaultValue: 'Light green',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Deshabilita el botón',
    },
    showIcon: {
      control: 'boolean',
      description: 'Muestra un ícono en el botón',
    },
    icon: {
      control: 'text',
      description: 'Clase FontAwesome del ícono (ej: fa-solid fa-star)',
    },
    positionIcon: {
      control: 'select',
      options: ['Left', 'Right'],
      description: 'Posición del ícono',
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    children: 'Botón primario',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'Secondary',
    size: 'M',
    mode: 'Light green',
    children: 'Botón secundario',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'Tertiary',
    size: 'M',
    mode: 'Light green',
    children: 'Botón terciario',
  },
};

export const Destruction: Story = {
  args: {
    variant: 'Destruction',
    size: 'M',
    mode: 'Light green',
    children: 'Eliminar',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'Ghost',
    size: 'M',
    mode: 'Light green',
    children: 'Botón ghost',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    isDisabled: true,
    children: 'Deshabilitado',
  },
};

export const ConIconoIzquierda: Story = {
  name: 'Con ícono izquierda',
  args: {
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    showIcon: true,
    icon: 'fa-solid fa-plus',
    positionIcon: 'Left',
    children: 'Agregar',
  },
};

export const ConIconoDerecha: Story = {
  name: 'Con ícono derecha',
  args: {
    variant: 'Primary',
    size: 'M',
    mode: 'Light green',
    showIcon: true,
    icon: 'fa-solid fa-arrow-right',
    positionIcon: 'Right',
    children: 'Siguiente',
  },
};

export const TamanioXS: Story = {
  name: 'Tamaño XS',
  args: {
    variant: 'Primary',
    size: 'XS',
    mode: 'Light green',
    children: 'Extra pequeño',
  },
};

export const TamanioLarge: Story = {
  name: 'Tamaño L',
  args: {
    variant: 'Primary',
    size: 'L',
    mode: 'Light green',
    children: 'Grande',
  },
};

export const ModoLightBlue: Story = {
  name: 'Modo Light blue',
  args: {
    variant: 'Primary',
    size: 'M',
    mode: 'Light blue',
    children: 'Light Blue',
  },
};
