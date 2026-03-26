import { Button, TextField } from "@/components";
import { useState } from "react";

const textFieldModes = ['Light green', 'Light blue'] as const;
const textFieldSizes = ['XS', 'S', 'M'] as const;

interface FieldConfig {
  label: string;
  placeholder: string;
  optional: boolean;
  iconLeft: string;
  iconRight: string;
  error: string;
}

const fieldsByMode: Record<string, FieldConfig[]> = {
  'Light green': [
    {
      label: 'Nombre',
      placeholder: 'Ingrese su nombre',
      optional: true,
      iconLeft: 'fa-regular fa-magnifying-glass',
      iconRight: '',
      error: '',
    },
    {
      label: 'Apellido',
      placeholder: '',
      optional: false,
      iconLeft: 'fa-regular fa-magnifying-glass',
      iconRight: '',
      error: 'Digite correctamente el apellido',
    },
    {
      label: 'Email',
      placeholder: '',
      optional: false,
      iconLeft: '',
      iconRight: '',
      error: 'Digite correctamente el correo',
    },
  ],
  'Light blue': [
    {
      label: 'Usuario',
      placeholder: '',
      optional: true,
      iconLeft: '',
      iconRight: '',
      error: '',
    },
    {
      label: 'Nombre mamá',
      placeholder: '',
      optional: false,
      iconLeft: '',
      iconRight: '',
      error: 'Digite correctamente el nombre',
    },
    {
      label: 'Nombre papá',
      placeholder: '',
      optional: false,
      iconLeft: 'fa-regular fa-magnifying-glass',
      iconRight: '',
      error: 'Digite correctamente el nombre',
    },
  ],
};

function TextFieldDemo() {
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const handleChange = (key: string) => (value: string) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const showForm = (mode: string) => {
    const keys = fieldsByMode[mode]!.map(
      (_f, i) => `${mode}-${textFieldSizes[i]}`,
    );
    const values = Object.fromEntries(keys.map((k) => [k, formValues[k] ?? '']));
    alert(JSON.stringify(values, null, 2));
  };

  return (
    <>
      <h1 className="demo-title">TextField</h1>

      {textFieldModes.map((mode) => (
        <section key={mode} style={{ marginBottom: '2rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>{mode}</h2>
          <div className="demo-textfield-row">
            {textFieldSizes.map((size, idx) => {
              const cfg = fieldsByMode[mode]![idx]!;
              const key = `${mode}-${size}`;
              return (
                <div key={size} className="demo-textfield-col">
                  <h3>{size}</h3>
                  <TextField
                    mode={mode}
                    size={size}
                    label={cfg.label}
                    placeholder={cfg.placeholder}
                    optional={cfg.optional}
                    iconLeft={cfg.iconLeft}
                    iconRight={cfg.iconRight}
                    error={cfg.error}
                    value={formValues[key] ?? ''}
                    onChange={handleChange(key)}
                  />
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <Button
              variant="Primary"
              size="M"
              mode={mode === 'Light green' ? 'Light green' : 'Light blue'}
              onClick={() => showForm(mode)}
            >
              Ver formulario
            </Button>
          </div>
        </section>
      ))}
    </>
  );
}

export default TextFieldDemo;