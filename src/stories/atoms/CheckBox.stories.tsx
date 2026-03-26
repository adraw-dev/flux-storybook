import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckBox } from '@/components/atoms/check-box';

const meta: Meta<typeof CheckBox> = {
  title: 'Atoms/CheckBox',
  component: CheckBox,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Etiqueta del checkbox',
    },
    mode: {
      control: 'select',
      options: ['Light blue', 'Light green'],
      description: 'Tema de color',
      defaultValue: 'Light green',
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita el checkbox',
    },
    checked: {
      control: 'boolean',
      description: 'Estado marcado (modo controlado)',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Estado indeterminado',
    },
    onCheckedChange: { action: 'checked-changed' },
    onValueChange: { action: 'value-changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Acepto los términos y condiciones',
    mode: 'Light green',
  },
};

export const Marcado: Story = {
  name: 'Marcado',
  args: {
    label: 'Opción seleccionada',
    mode: 'Light green',
    defaultChecked: true,
  },
};

export const Indeterminado: Story = {
  name: 'Indeterminado',
  args: {
    label: 'Selección parcial',
    mode: 'Light green',
    indeterminate: true,
  },
};

export const Deshabilitado: Story = {
  name: 'Deshabilitado',
  args: {
    label: 'Opción no disponible',
    mode: 'Light green',
    disabled: true,
  },
};

export const DeshabilitadoMarcado: Story = {
  name: 'Deshabilitado marcado',
  args: {
    label: 'Opción fija',
    mode: 'Light green',
    disabled: true,
    defaultChecked: true,
  },
};

export const SinEtiqueta: Story = {
  name: 'Sin etiqueta',
  args: {
    mode: 'Light green',
  },
};

export const ModoLightBlue: Story = {
  name: 'Modo Light blue',
  args: {
    label: 'Opción en Light Blue',
    mode: 'Light blue',
  },
};

export const ModoLightGreenMarcado: Story = {
  name: 'Modo Light Green marcado',
  args: {
    label: 'Opción seleccionada',
    mode: 'Light green',
    defaultChecked: true,
  },
};
