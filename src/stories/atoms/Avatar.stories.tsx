import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '@/components/atoms/avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Atoms/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['Light blue', 'Light green'],
      description: 'Tema de color del avatar',
      defaultValue: 'Light green',
    },
    size: {
      control: 'select',
      options: ['XXS', 'XS', 'S', 'M', 'L'],
      description: 'Tamaño del avatar',
    },
    background: {
      control: 'select',
      options: ['Brand', 'Image', 'Grey', 'Violet', 'Turquoise', 'Yellow', 'Orange'],
      description: 'Fondo del avatar',
    },
    initials: {
      control: 'text',
      description: 'Iniciales a mostrar (máx 2 caracteres)',
    },
    imageUrl: {
      control: 'text',
      description: 'URL de imagen para el fondo Image',
    },
    isClickable: {
      control: 'boolean',
      description: 'Hace el avatar clickeable',
    },
    onClickAvatar: { action: 'avatar-clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Iniciales: Story = {
  args: {
    size: 'M',
    mode: 'Light green',
    background: 'Brand',
    initials: 'AB',
  },
};

export const ConImagen: Story = {
  name: 'Con imagen',
  args: {
    size: 'M',
    mode: 'Light green',
    background: 'Image',
    imageUrl: 'https://i.pravatar.cc/150?img=47',
  },
};

export const FondoGris: Story = {
  name: 'Fondo gris',
  args: {
    size: 'M',
    mode: 'Light green',
    background: 'Grey',
    initials: 'JD',
  },
};

export const FondoVioleta: Story = {
  name: 'Fondo violeta',
  args: {
    size: 'M',
    mode: 'Light green',
    background: 'Violet',
    initials: 'MR',
  },
};

export const FondoTurquesa: Story = {
  name: 'Fondo turquesa',
  args: {
    size: 'M',
    mode: 'Light green',
    background: 'Turquoise',
    initials: 'KP',
  },
};

export const TamanioXXS: Story = {
  name: 'Tamaño XXS',
  args: {
    size: 'XXS',
    mode: 'Light green',
    background: 'Brand',
    initials: 'A',
  },
};

export const TamanioXS: Story = {
  name: 'Tamaño XS',
  args: {
    size: 'XS',
    mode: 'Light green',
    background: 'Brand',
    initials: 'AB',
  },
};

export const TamanioS: Story = {
  name: 'Tamaño S',
  args: {
    size: 'S',
    mode: 'Light green',
    background: 'Brand',
    initials: 'AB',
  },
};

export const TamanioL: Story = {
  name: 'Tamaño L',
  args: {
    size: 'L',
    mode: 'Light green',
    background: 'Brand',
    initials: 'AB',
  },
};

export const Clickeable: Story = {
  args: {
    size: 'L',
    mode: 'Light green',
    background: 'Brand',
    initials: 'AB',
    isClickable: true,
  },
};

export const ModoLightBlue: Story = {
  name: 'Modo Light blue',
  args: {
    size: 'M',
    mode: 'Light blue',
    background: 'Brand',
    initials: 'AB',
  },
};
