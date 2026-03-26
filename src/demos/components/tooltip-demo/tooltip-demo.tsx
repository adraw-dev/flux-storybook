import { Tooltip } from '@/components';

const positions = [
  'top',
  'top-left',
  'top-right',
  'top-none',
  'bottom',
  'bottom-left',
  'bottom-right',
  'bottom-none',
  'left',
  'left-top',
  'left-bottom',
  'left-none',
  'right',
  'right-top',
  'right-bottom',
  'right-none',
] as const;

function TooltipDemo() {
  const tooltipText = 'Ancho máximo del tooltip es de 240 px; ajustar el alto si es necesario.';

  return (
    <>
      <h1 className="demo-title">Tooltip</h1>

      {/* Light green / Off */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Light green / Off</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            padding: '2rem',
          }}
        >
          {positions.map((pos) => (
            <div
              key={`light-green-off-${pos}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100px',
              }}
            >
              <Tooltip
                mode="Light green"
                style="Off"
                position={pos}
                text={tooltipText}
              >
                <span style={{ cursor: 'pointer' }}>Tooltip {pos}</span>
              </Tooltip>
            </div>
          ))}
        </div>
      </section>

      {/* Light green / On */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Light green / On</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            padding: '2rem',
          }}
        >
          {positions.slice(0, 4).map((pos) => (
            <div
              key={`light-green-on-${pos}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100px',
              }}
            >
              <Tooltip
                mode="Light green"
                style="On"
                position={pos}
                text={tooltipText}
              >
                <span style={{ cursor: 'pointer' }}>Tooltip {pos}</span>
              </Tooltip>
            </div>
          ))}
        </div>
      </section>

      {/* Light blue / Off */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Light blue / Off</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            padding: '2rem',
          }}
        >
          {positions.map((pos) => (
            <div
              key={`light-blue-off-${pos}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100px',
              }}
            >
              <Tooltip
                mode="Light blue"
                style="Off"
                position={pos}
                text={tooltipText}
              >
                <span style={{ cursor: 'pointer' }}>Tooltip {pos}</span>
              </Tooltip>
            </div>
          ))}
        </div>
      </section>

      {/* Light blue / On */}
      <section>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Light blue / On</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            padding: '2rem',
          }}
        >
          {positions.slice(0, 4).map((pos) => (
            <div
              key={`light-blue-on-${pos}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100px',
              }}
            >
              <Tooltip
                mode="Light blue"
                style="On"
                position={pos}
                text={tooltipText}
              >
                <span style={{ cursor: 'pointer' }}>Tooltip {pos}</span>
              </Tooltip>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default TooltipDemo;
