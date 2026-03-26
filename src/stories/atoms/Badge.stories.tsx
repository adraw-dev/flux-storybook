import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'Success',
        'Destruction',
        'Warning',
        'Orange',
        'Turquoise',
        'Violet',
        'Green Brand',
        'Green Grey',
        'Blue Brand',
        'Blue Grey',
      ],
      description: 'Color del badge',
    },
    size: {
      control: 'select',
      options: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
      description: 'Tamaño del badge',
    },
    type: {
      control: 'select',
      options: ['Number', 'Icon', 'Text'],
      description: 'Tipo de contenido del badge',
    },
    icon: {
      control: 'text',
      description: 'Clase FontAwesome del ícono (para type=Icon)',
    },
    text: {
      control: 'text',
      description: 'Texto del badge (para type=Number o type=Text)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const NumeroSuccess: Story = {
  name: 'Número - Success',
  args: {
    variant: 'Success',
    size: 'M',
    type: 'Number',
    text: '5',
  },
};

export const NumeroDestruccion: Story = {
  name: 'Número - Destruction',
  args: {
    variant: 'Destruction',
    size: 'M',
    type: 'Number',
    text: '99',
  },
};

export const NumeroWarning: Story = {
  name: 'Número - Warning',
  args: {
    variant: 'Warning',
    size: 'M',
    type: 'Number',
    text: '3',
  },
};

export const TextoSuccess: Story = {
  name: 'Texto - Success',
  args: {
    variant: 'Success',
    size: 'M',
    type: 'Text',
    text: 'Activo',
  },
};

export const TextoDestruccion: Story = {
  name: 'Texto - Destruction',
  args: {
    variant: 'Destruction',
    size: 'M',
    type: 'Text',
    text: 'Error',
  },
};

export const IconoVioleta: Story = {
  name: 'Ícono - Violet',
  args: {
    variant: 'Violet',
    size: 'M',
    type: 'Icon',
    icon: 'fa-solid fa-star',
  },
};

export const IconoTurquesa: Story = {
  name: 'Ícono - Turquoise',
  args: {
    variant: 'Turquoise',
    size: 'M',
    type: 'Icon',
    icon: 'fa-solid fa-check',
  },
};

export const TamanioXXS: Story = {
  name: 'Tamaño XXS',
  args: {
    variant: 'Blue Brand',
    size: 'XXS',
    type: 'Number',
    text: '1',
  },
};

export const TamanioXL: Story = {
  name: 'Tamaño XL',
  args: {
    variant: 'Success',
    size: 'XL',
    type: 'Text',
    text: 'Completado',
  },
};

export const BlueBrand: Story = {
  name: 'Blue Brand',
  args: {
    variant: 'Blue Brand',
    size: 'M',
    type: 'Text',
    text: 'Nuevo',
  },
};

export const GreenGrey: Story = {
  name: 'Green Grey',
  args: {
    variant: 'Green Grey',
    size: 'M',
    type: 'Number',
    text: '12',
  },
};
