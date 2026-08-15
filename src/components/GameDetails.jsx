export default function GameDetails() {
  const tags = [
    'Multiplayer', 'Horror', 'Survival Horror', 'Online Co-Op',
    'Action', 'Co-op', 'Psychological Horror', 'Asymmetric VR',
    'Gore', 'Stealth',
  ];

  return (
    <div>
      {/* Game header capsule */}
      <div style={{
        backgroundColor: '#0e1b2a',
        borderRadius: '4px',
        overflow: 'hidden',
        border: '1px solid rgba(42,71,94,0.25)',
      }}>
        <img
          src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/header.jpg?t=1784216454"
          alt="Dead by Daylight"
          style={{ width: '100%', display: 'block' }}
        />

        {/* Description block */}
        <div style={{ padding: '16px' }}>
          <p style={{
            fontSize: '13px',
            color: '#acb2b8',
            lineHeight: '1.6',
            marginBottom: '18px',
          }}>
            10 years of horror. 10 years of jump scares and close calls. 10 years of brutal sacrifices
            and thrilling escapes. Trapped forever in a realm of eldritch evil where even death is not
            an escape, four determined Survivors face a bloodthirsty Killer in a vicious game of nerve and wits.
          </p>

          {/* Info rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '12px' }}>
            {[
              { label: 'RECENT REVIEWS:', value: 'Very Positive', isLink: true },
              { label: 'ALL REVIEWS:', value: 'Very Positive', extra: '(654,571)', isLink: true },
              { label: 'RELEASE DATE:', value: 'Jun 14, 2016', isLink: false },
              { label: 'DEVELOPER:', value: 'Behaviour Interactive Inc.', isLink: true },
              { label: 'PUBLISHER:', value: 'Behaviour Interactive Inc.', isLink: true },
            ].map(({ label, value, extra, isLink }) => (
              <div key={label} style={{ display: 'flex' }}>
                <span style={{ color: '#556772', width: '130px', flexShrink: 0 }}>{label}</span>
                <span style={{ color: isLink ? '#66c0f4' : '#b8b6b4' }}>{value}</span>
                {extra && <span style={{ color: '#8f98a0', marginLeft: '4px' }}>{extra}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div style={{ marginTop: '14px' }}>
        <h3 style={{
          fontSize: '11px',
          color: '#556772',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: '8px',
        }}>
          Popular user-defined tags for this product:
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {tags.map((tag) => (
            <a
              key={tag}
              href="#"
              style={{
                backgroundColor: 'rgba(70,130,180,0.2)',
                fontSize: '11px',
                color: '#66c0f4',
                padding: '3px 8px',
                borderRadius: '3px',
                textDecoration: 'none',
                transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = 'rgba(70,130,180,0.4)'; e.target.style.color = '#ffffff'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = 'rgba(70,130,180,0.2)'; e.target.style.color = '#66c0f4'; }}
            >
              {tag}
            </a>
          ))}
          <a href="#" style={{ fontSize: '11px', color: '#556772', padding: '3px 6px', textDecoration: 'none' }}>+</a>
        </div>
      </div>
    </div>
  );
}
