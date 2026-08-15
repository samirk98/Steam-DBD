export default function SystemRequirements() {
  const specs = {
    minimum: [
      { label: 'OS', value: '64-bit Operating Systems (Windows 10)' },
      { label: 'Processor', value: 'Intel Core i3-4170 or AMD FX-8120' },
      { label: 'Memory', value: '8 GB RAM' },
      { label: 'Graphics', value: 'DX11 Compatible GeForce GTX 460 1GB or AMD HD 6850 1GB' },
      { label: 'DirectX', value: 'Version 11' },
      { label: 'Network', value: 'Broadband Internet connection' },
      { label: 'Storage', value: '50 GB available space' },
      { label: 'Sound Card', value: 'DX11 compatible' },
      { label: 'Additional Notes', value: 'With these minimum requirements, it is recommended that the game is played on Low quality settings' },
    ],
    recommended: [
      { label: 'OS', value: '64-bit Operating Systems (Windows 10)' },
      { label: 'Processor', value: 'Intel Core i3-4170 or AMD FX-8300 or higher' },
      { label: 'Memory', value: '8 GB RAM' },
      { label: 'Graphics', value: 'DX11 Compatible GeForce 760 or AMD HD 8800 or higher with 4GB of RAM' },
      { label: 'DirectX', value: 'Version 11' },
      { label: 'Network', value: 'Broadband Internet connection' },
      { label: 'Storage', value: '50 GB available space' },
      { label: 'Sound Card', value: 'DX11 compatible' },
    ],
  };

  return (
    <div style={{ marginTop: '28px' }}>
      <h2 style={{
        fontSize: '14px',
        color: '#ffffff',
        fontWeight: '400',
        marginBottom: '14px',
        paddingBottom: '8px',
        borderBottom: '1px solid rgba(42,71,94,0.5)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
      }}>
        System Requirements
      </h2>

      {/* Platform tab */}
      <div style={{ display: 'flex', marginBottom: '0' }}>
        <button style={{
          backgroundColor: 'rgba(103,193,245,0.08)',
          border: '1px solid rgba(103,193,245,0.25)',
          borderBottom: 'none',
          color: '#67c1f5',
          fontSize: '12px',
          fontWeight: '500',
          padding: '6px 18px',
          borderRadius: '4px 4px 0 0',
          cursor: 'pointer',
        }}>
          Windows
        </button>
      </div>

      <div style={{
        backgroundColor: 'rgba(14,27,43,0.4)',
        border: '1px solid rgba(42,71,94,0.2)',
        borderRadius: '0 4px 4px 4px',
        padding: '18px',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
          {/* Minimum */}
          <div>
            <h3 style={{ fontSize: '12px', color: '#c6d4df', fontWeight: '700', marginBottom: '10px', textTransform: 'uppercase' }}>
              Minimum:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px', color: '#8f98a0' }}>
              {specs.minimum.map(({ label, value }) => (
                <div key={label}>
                  <span style={{ color: '#c6d4df' }}>{label}: </span>
                  {value}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended */}
          <div>
            <h3 style={{ fontSize: '12px', color: '#c6d4df', fontWeight: '700', marginBottom: '10px', textTransform: 'uppercase' }}>
              Recommended:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px', color: '#8f98a0' }}>
              {specs.recommended.map(({ label, value }) => (
                <div key={label}>
                  <span style={{ color: '#c6d4df' }}>{label}: </span>
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
