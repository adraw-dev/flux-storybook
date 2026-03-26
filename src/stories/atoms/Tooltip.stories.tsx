import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from '@/components/atoms/tooltip';
import { Button } from '@/components/atoms/button';

const meta: Meta<typeof Tooltip> = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '80px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    text: {
      control: 'text',
      description: 'Texto del tooltip',
    },
    mode: {
      control: 'select',
      options: ['Light blue', 'Light green'],
      description: 'Tema de color',
      defaultValue: 'Light green',
    },
    style: {
      control: 'select',
      options: ['Off', 'On'],
      description: 'Estilo del tooltip',
    },
    position: {
      control: 'select',
      options: [
        'top', 'top-left', 'top-right', 'top-none',
        'bottom', 'bottom-left', 'bottom-right', 'bottom-none',
        'left', 'left-top', 'left-bottom', 'left-none',
        'right', 'right-top', 'right-bottom', 'right-none',
      ],
      description: 'Posición del tooltip',
    },
    isVisible: {
      control: 'boolean',
      description: 'Controla la visibilidad (modo controlado)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Arriba: Story = {
  name: 'Posición arriba',
  args: {
    text: 'Este es un tooltip informativo',
    mode: 'Light green',
    position: 'top',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const Abajo: Story = {
  name: 'Posición abajo',
  args: {
    text: 'Tooltip en la parte inferior',
    mode: 'Light green',
    position: 'bottom',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const Izquierda: Story = {
  name: 'Posición izquierda',
  args: {
    text: 'Tooltip a la izquierda',
    mode: 'Light green',
    position: 'left',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const Derecha: Story = {
  name: 'Posición derecha',
  args: {
    text: 'Tooltip a la derecha',
    mode: 'Light green',
    position: 'right',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const ArribaIzquierda: Story = {
  name: 'Arriba izquierda',
  args: {
    text: 'Alineado arriba a la izquierda',
    mode: 'Light green',
    position: 'top-left',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const AbajoDerecha: Story = {
  name: 'Abajo derecha',
  args: {
    text: 'Alineado abajo a la derecha',
    mode: 'Light green',
    position: 'bottom-right',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const SinFlecha: Story = {
  name: 'Sin flecha (top-none)',
  args: {
    text: 'Tooltip sin flecha indicadora',
    mode: 'Light green',
    position: 'top-none',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light green">Pasa el cursor</Button>,
  },
};

export const Visible: Story = {
  name: 'Siempre visible',
  args: {
    text: 'Este tooltip siempre está visible',
    mode: 'Light green',
    position: 'top',
    style: 'On',
    isVisible: true,
    children: <Button variant="Primary" size="M" mode="Light green">Trigger</Button>,
  },
};

export const ModoLightBlue: Story = {
  name: 'Modo Light blue',
  args: {
    text: 'Tooltip en modo Light Blue',
    mode: 'Light blue',
    position: 'top',
    style: 'On',
    children: <Button variant="Secondary" size="M" mode="Light blue">Pasa el cursor</Button>,
  },
};
