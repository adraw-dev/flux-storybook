import { Badge, type BadgeColor } from '@/components/atoms/badge';

const badgeSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL'] as const;
const badgeVariants: BadgeColor[] = [
  'Success',
  'Destruction',
  'Warning',
  'Orange',
  'Turquoise',
  'Violet',
];

function getNumberBadgeText(
  size: (typeof badgeSizes)[number],
  variant: BadgeColor,
) {
  if (size === 'XXS') {
    return '';
  }
  return variant === 'Success' ? '000+' : '888';
}

function BadgeDemo() {
  return (
    <>
      <h1 className="demo-title">Badge</h1>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '0.75rem' }}>Number</h2>
        <div className="badge-grid badge-grid--header">
          <span />
          {badgeSizes.map((size) => (
            <strong key={size}>{size}</strong>
          ))}
        </div>
        {badgeVariants.map((variant) => (
          <div key={`number-${variant}`} className="badge-grid">
            <strong>{variant}</strong>
            {badgeSizes.map((size) => (
              <div key={`${variant}-${size}`} style={{ display: 'flex', justifyContent: 'center' }}>
                <Badge
                  size={size}
                  variant={variant}
                  type="Number"
                  text={getNumberBadgeText(size, variant)}
                />
              </div>
            ))}
          </div>
        ))}
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '0.75rem' }}>Icon</h2>
        <div className="badge-grid badge-grid--header">
          <span />
          {badgeSizes.map((size) => (
            <strong key={size}>{size}</strong>
          ))}
        </div>
        {badgeVariants.slice(0, 3).map((variant) => (
          <div key={`icon-${variant}`} className="badge-grid">
            <strong>{variant}</strong>
            {badgeSizes.map((size) => (
              <div key={`${variant}-icon-${size}`} style={{ display: 'flex', justifyContent: 'center' }}>
                <Badge
                  size={size}
                  variant={variant}
                  type="Icon"
                  icon="fa-solid fa-check"
                  text=""
                />
              </div>
            ))}
          </div>
        ))}
      </section>

      <section>
        <h2 style={{ marginBottom: '0.75rem' }}>Text</h2>
        <div className="badge-grid badge-grid--header">
          <span />
          {badgeSizes.map((size) => (
            <strong key={size}>{size}</strong>
          ))}
        </div>
        {badgeVariants.slice(0, 3).map((variant) => (
          <div key={`text-${variant}`} className="badge-grid">
            <strong>{variant}</strong>
            {badgeSizes.map((size) => (
              <div key={`${variant}-text-${size}`} style={{ display: 'flex', justifyContent: 'center' }}>
                <Badge
                  size={size}
                  variant={variant}
                  type="Text"
                  text={size === 'XXS' ? '' : 'Texto'}
                />
              </div>
            ))}
          </div>
        ))}
      </section>
    </>
  );
}

export default BadgeDemo;
