import { Link } from 'react-router-dom';

export default function PurchaseArea() {
  const dlcItems = [
    { name: 'Dead by Daylight - Dungeons & Dragons', price: '$11.99' },
    { name: 'Dead by Daylight - Vecna', price: '$4.99' },
    { name: 'Dead by Daylight - Taurie Cain', price: '$4.99' },
    { name: 'Dead by Daylight - Lara Croft', price: '$11.99' },
    { name: 'Dead by Daylight - Nicolas Cage', price: '$4.99' },
  ];

  return (
    <div style={{ marginTop: '20px' }}>
      {/* Main game purchase box */}
      <div style={{
        background: 'linear-gradient(to right, rgba(0,0,0,0.3), rgba(14,27,43,0.6))',
        borderRadius: '4px',
        overflow: 'hidden',
        border: '1px solid rgba(42,71,94,0.2)',
      }}>
        <div style={{ padding: '16px 18px' }}>
          <h2 style={{ fontSize: '14px', color: '#ffffff', fontWeight: '400', marginBottom: '14px' }}>
            Buy Dead by Daylight
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Platform icon */}
            <div style={{ color: '#8f98a0' }}>
              <svg style={{ width: '18px', height: '18px', fill: 'currentColor' }} viewBox="0 0 16 16">
                <path d="M0 1.5A1.5 1.5 0 0 1 1.5 0h13A1.5 1.5 0 0 1 16 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5v-13zM2 3v10h12V3H2z"/>
              </svg>
            </div>

            <div style={{ flex: 1 }} />

            {/* Price + Cart button */}
            <div style={{ display: 'flex', alignItems: 'stretch', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                backgroundColor: 'rgba(0,0,0,0.5)',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
              }}>
                <span style={{ fontSize: '14px', color: '#acdbf5', fontWeight: '500' }}>$14.99</span>
              </div>
              <Link
                to="/checkout"
                style={{
                  backgroundColor: '#5c7e10',
                  color: '#d2efa9',
                  fontSize: '13px',
                  fontWeight: '600',
                  padding: '8px 20px',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  transition: 'background-color 0.15s',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={(e) => { e.target.style.backgroundColor = '#7fb822'; e.target.style.color = '#ffffff'; }}
                onMouseLeave={(e) => { e.target.style.backgroundColor = '#5c7e10'; e.target.style.color = '#d2efa9'; }}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* DLC section */}
      <div style={{ marginTop: '24px' }}>
        <h2 style={{ fontSize: '14px', color: '#ffffff', marginBottom: '8px', fontWeight: '400' }}>Content For This Game</h2>
        <p style={{ fontSize: '11px', color: '#8f98a0', marginBottom: '12px' }}>
          Browse all <span style={{ color: '#66c0f4', cursor: 'pointer' }}>194 DLC</span>
        </p>

        {/* DLC items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
          {dlcItems.map((dlc, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'rgba(14,27,42,0.7)',
                padding: '10px 14px',
                cursor: 'pointer',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(26,58,92,0.5)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(14,27,42,0.7)'; }}
            >
              <span style={{ fontSize: '12px', color: '#c6d4df', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: '16px' }}>
                {dlc.name}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                <span style={{ fontSize: '12px', color: '#acdbf5' }}>{dlc.price}</span>
                <button style={{
                  backgroundColor: '#5c7e10',
                  color: '#d2efa9',
                  fontSize: '11px',
                  fontWeight: '600',
                  padding: '5px 14px',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s',
                }}
                onMouseEnter={(e) => { e.target.style.backgroundColor = '#7fb822'; }}
                onMouseLeave={(e) => { e.target.style.backgroundColor = '#5c7e10'; }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wishlist + Follow buttons */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '18px' }}>
        {[
          { label: '♡ Add to your Wishlist', flex: 1 },
          { label: 'Follow', flex: 1 },
          { label: 'Ignore', flex: 0, extraPadding: true },
        ].map((btn, i) => (
          <button
            key={i}
            style={{
              flex: btn.flex || 'none',
              backgroundColor: 'rgba(39,65,85,0.6)',
              border: '1px solid rgba(42,71,94,0.7)',
              color: '#67c1f5',
              fontSize: '12px',
              fontWeight: '500',
              padding: btn.extraPadding ? '10px 18px' : '10px 14px',
              borderRadius: '3px',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = '#2a475e'; e.target.style.color = '#ffffff'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = 'rgba(39,65,85,0.6)'; e.target.style.color = '#67c1f5'; }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
