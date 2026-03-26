import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '@/components/atoms/text-field';

const meta: Meta<typeof TextField> = {
  title: 'Atoms/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Etiqueta del campo',
    },
    placeholder: {
      control: 'text',
      description: 'Texto de placeholder',
    },
    mode: {
      control: 'select',
      options: ['Light blue', 'Light green'],
      description: 'Tema de color',
      defaultValue: 'Light green',
    },
    size: {
      control: 'select',
      options: ['XS', 'S', 'M'],
      description: 'Tamaño del campo',
    },
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'search', 'tel', 'url'],
      description: 'Tipo HTML del input',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Deshabilita el campo',
    },
    readOnly: {
      control: 'boolean',
      description: 'Campo de solo lectura',
    },
    hasError: {
      control: 'boolean',
      description: 'Muestra estado de error',
    },
    error: {
      control: 'text',
      description: 'Mensaje de error',
    },
    optional: {
      control: 'boolean',
      description: 'Muestra indicador "(Opcional)"',
    },
    iconLeft: {
      control: 'text',
      description: 'Clase FontAwesome del ícono izquierdo',
    },
    iconRight: {
      control: 'text',
      description: 'Clase FontAwesome del ícono derecho',
    },
    maxLength: {
      control: 'number',
      description: 'Cantidad máxima de caracteres',
    },
    onChange: { action: 'changed' },
    onEnter: { action: 'enter-pressed' },
    onBlur: { action: 'blurred' },
    onClickIconRight: { action: 'icon-right-clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Nombre',
    placeholder: 'Ingresa tu nombre',
    mode: 'Light green',
    size: 'M',
  },
};

export const ConValor: Story = {
  name: 'Con valor',
  args: {
    label: 'Correo electrónico',
    placeholder: 'ejemplo@correo.com',
    mode: 'Light green',
    size: 'M',
    value: 'usuario@empresa.com',
  },
};

export const Opcional: Story = {
  name: 'Opcional',
  args: {
    label: 'Teléfono',
    placeholder: '+57 300 000 0000',
    mode: 'Light green',
    size: 'M',
    optional: true,
  },
};

export const ConError: Story = {
  name: 'Con error',
  args: {
    label: 'Correo electrónico',
    placeholder: 'ejemplo@correo.com',
    mode: 'Light green',
    size: 'M',
    hasError: true,
    error: 'El correo electrónico no es válido',
  },
};

export const Deshabilitado: Story = {
  name: 'Deshabilitado',
  args: {
    label: 'Campo deshabilitado',
    placeholder: 'No disponible',
    mode: 'Light green',
    size: 'M',
    isDisabled: true,
  },
};

export const SoloLectura: Story = {
  name: 'Solo lectura',
  args: {
    label: 'Código de referencia',
    mode: 'Light green',
    size: 'M',
    value: 'REF-2024-001',
    readOnly: true,
  },
};

export const ConIconoIzquierdo: Story = {
  name: 'Con ícono izquierdo',
  args: {
    label: 'Buscar',
    placeholder: 'Escribe para buscar...',
    mode: 'Light green',
    size: 'M',
    iconLeft: 'fa-solid fa-magnifying-glass',
  },
};

export const ConIconoDerecho: Story = {
  name: 'Con ícono derecho',
  args: {
    label: 'Contraseña',
    placeholder: 'Ingresa tu contraseña',
    type: 'password',
    mode: 'Light green',
    size: 'M',
    iconRight: 'fa-solid fa-eye',
  },
};

export const ConAmbosIconos: Story = {
  name: 'Con ambos íconos',
  args: {
    label: 'Campo con íconos',
    placeholder: 'Buscar usuario...',
    mode: 'Light green',
    size: 'M',
    iconLeft: 'fa-solid fa-user',
    iconRight: 'fa-solid fa-xmark',
  },
};

export const TamanioXS: Story = {
  name: 'Tamaño XS',
  args: {
    label: 'Campo pequeño',
    placeholder: 'Texto...',
    mode: 'Light green',
    size: 'XS',
  },
};

export const TamanioS: Story = {
  name: 'Tamaño S',
  args: {
    label: 'Campo mediano',
    placeholder: 'Texto...',
    mode: 'Light green',
    size: 'S',
  },
};

export const ModoLightBlue: Story = {
  name: 'Modo Light blue',
  args: {
    label: 'Campo en Light Blue',
    placeholder: 'Escribe aquí...',
    mode: 'Light blue',
    size: 'M',
  },
};

export const Contrasena: Story = {
  name: 'Contraseña',
  args: {
    label: 'Contraseña',
    placeholder: '••••••••',
    type: 'password',
    mode: 'Light blue',
    size: 'M',
  },
};
