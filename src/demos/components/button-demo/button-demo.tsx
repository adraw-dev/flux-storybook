import { Button, ButtonProps } from "@/components";

const variants: ButtonProps['variant'][] = [
  'Primary',
  'Secondary',
  'Tertiary',
  'Ghost',
  'Destruction',
  'Destruction ghost',
];
const sizes: ButtonProps['size'][] = ['XS', 'S', 'M', 'L'];
const modes: ButtonProps['mode'][] = ['Light green', 'Light blue'];

function ButtonGrid({ mode }: { mode: ButtonProps['mode'] }) {
  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>{mode}</h2>
      <div className="demo-grid demo-grid--header">
        <span />
        {sizes.map((s) => (
          <span key={s} style={{ fontWeight: 600, textAlign: 'center' }}>
            {s}
          </span>
        ))}
      </div>
      {variants.map((variant) => (
        <div key={variant} className="demo-grid">
          <span style={{ fontWeight: 600 }}>{variant}</span>
          {sizes.map((size) => (
            <div key={size} style={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                variant={variant}
                size={size}
                mode={mode}
                showIcon
                icon="fa-solid fa-plus"
                positionIcon="Left"
              >
                Button
              </Button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function ButtonDemo() {
  return (
    <>
      <h1 className="demo-title">Button</h1>
      <div className="demo-columns">
        {modes.map((mode) => (
          <ButtonGrid key={mode} mode={mode} />
        ))}
      </div>
    </>
  );
}

export default ButtonDemo;