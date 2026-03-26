import { IconButton, type IconButtonProps } from '@/components';

const modes: IconButtonProps['mode'][] = ['Light blue', 'Light green'];
const variants: IconButtonProps['variant'][] = [
  'Primary',
  'Secondary',
  'Tertiary',
  'Ghost',
  'Destruction',
  'Destruction ghost',
];
const sizes: IconButtonProps['size'][] = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

function IconButtonDemo() {
  return (
    <>
      <h1 className="demo-title">Icon Button</h1>
      {modes.map((mode) => (
        <section key={mode} style={{ marginBottom: '2rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '0.75rem' }}>{mode}</h2>
          <div className="icon-grid icon-grid--header">
            <span />
            {sizes.map((size) => (
              <strong key={size}>{size}</strong>
            ))}
          </div>
          {variants.map((variant) => (
            <div key={`${mode}-${variant}`} className="icon-grid">
              <strong>{variant}</strong>
              {sizes.map((size) => (
                <div key={`${mode}-${variant}-${size}`} style={{ display: 'flex', justifyContent: 'center' }}>
                  <IconButton
                    icon={size === 'L' ? 'fa-solid fa-house' : 'fa-solid fa-plus'}
                    mode={mode}
                    variant={variant}
                    size={size}
                    showTooltip
                    tooltipText="Acción"
                  />
                </div>
              ))}
            </div>
          ))}
          <div className="icon-grid" style={{ marginTop: '1rem' }}>
            <strong>Primary - Disabled</strong>
            {sizes.map((size) => (
              <div key={`${mode}-disabled-${size}`} style={{ display: 'flex', justifyContent: 'center' }}>
                <IconButton
                  icon={size === 'L' ? 'fa-solid fa-house' : 'fa-solid fa-plus'}
                  mode={mode}
                  variant="Primary"
                  size={size}
                  isDisabled
                  showTooltip
                  tooltipText="Acción"
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export default IconButtonDemo;
