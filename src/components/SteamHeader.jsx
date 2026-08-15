import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SteamHeader() {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredMenu, setHoveredMenu] = useState(null);

  const storeDropdown = [
    { label: 'Home', href: '#' },
    { label: 'Discovery Queue', href: '#' },
    { label: 'Wishlist', href: '#' },
    { label: 'Points Shop', href: '#' },
    { label: 'News', href: '#' },
    { label: 'Charts', href: '#' },
  ];

  const communityDropdown = [
    { label: 'Home', href: '#' },
    { label: 'Discussions', href: '#' },
    { label: 'Workshop', href: '#' },
    { label: 'Market', href: '#' },
    { label: 'Broadcasts', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar - darkest */}
      <div
        className="flex items-center justify-between"
        style={{
          backgroundColor: '#171a21',
          height: '40px',
          maxWidth: '940px',
          margin: '0 auto',
          padding: '0 8px',
        }}
      >
        {/* Left: Steam Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <svg viewBox="0 0 30 30" style={{ width: '24px', height: '24px', fill: '#c5c3c0' }}>
            <path d="M15 0C6.716 0 0 6.716 0 15c0 7.384 5.344 13.52 12.377 14.77l3.573-4.52a6.5 6.5 0 0 1-1.95-.3l-2.846 2.062a4.5 4.5 0 0 1-5.73-6.125l-4.73-1.93A13.004 13.004 0 0 0 15 28c7.18 0 13-5.82 13-13S22.18 2 15 2V0z"/>
          </svg>
          <span style={{ color: '#c5c3c0', fontSize: '12px', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Steam
          </span>
        </Link>

        {/* Right: Install, Login */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px' }}>
          <a href="#" style={{
            backgroundColor: '#5c7e10',
            color: '#d2efa9',
            padding: '2px 12px',
            borderRadius: '2px',
            fontSize: '10px',
            fontWeight: '600',
            textDecoration: 'none',
            letterSpacing: '0.03em',
          }}>
            Install Steam
          </a>
          <span style={{ color: '#b8b6b4', opacity: 0.3 }}>|</span>
          <a href="#" style={{ color: '#b8b6b4', textDecoration: 'none', fontSize: '11px' }}>login</a>
          <span style={{ color: '#b8b6b4', opacity: 0.3 }}>|</span>
          <a href="#" style={{ color: '#b8b6b4', textDecoration: 'none', fontSize: '11px' }}>language ▾</a>
        </div>
      </div>

      {/* Main navigation bar */}
      <div style={{
        background: 'linear-gradient(to right, #1a3a5c, #1e3c5b, #1a3a5c)',
      }}>
        <nav style={{
          maxWidth: '940px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          height: '40px',
          padding: '0 8px',
          gap: '0px',
        }}>
          {/* Store */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setHoveredMenu('store')}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <a href="#" style={{
              display: 'block',
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: '500',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: hoveredMenu === 'store' ? '#ffffff' : '#b8b6b4',
              backgroundColor: hoveredMenu === 'store' ? 'rgba(255,255,255,0.08)' : 'transparent',
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}>
              Store
            </a>
            {hoveredMenu === 'store' && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                backgroundColor: '#171a21',
                border: '1px solid rgba(61,68,80,0.5)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                minWidth: '170px',
                zIndex: 50,
                padding: '4px 0',
              }}>
                {storeDropdown.map((item) => (
                  <a key={item.label} href={item.href} style={{
                    display: 'block',
                    padding: '6px 16px',
                    fontSize: '12px',
                    color: '#b8b6b4',
                    textDecoration: 'none',
                    transition: 'all 0.1s',
                  }}
                  onMouseEnter={(e) => { e.target.style.color = '#fff'; e.target.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                  onMouseLeave={(e) => { e.target.style.color = '#b8b6b4'; e.target.style.backgroundColor = 'transparent'; }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Community */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setHoveredMenu('community')}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <a href="#" style={{
              display: 'block',
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: '500',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: hoveredMenu === 'community' ? '#ffffff' : '#b8b6b4',
              backgroundColor: hoveredMenu === 'community' ? 'rgba(255,255,255,0.08)' : 'transparent',
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}>
              Community
            </a>
            {hoveredMenu === 'community' && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                backgroundColor: '#171a21',
                border: '1px solid rgba(61,68,80,0.5)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                minWidth: '170px',
                zIndex: 50,
                padding: '4px 0',
              }}>
                {communityDropdown.map((item) => (
                  <a key={item.label} href={item.href} style={{
                    display: 'block',
                    padding: '6px 16px',
                    fontSize: '12px',
                    color: '#b8b6b4',
                    textDecoration: 'none',
                    transition: 'all 0.1s',
                  }}
                  onMouseEnter={(e) => { e.target.style.color = '#fff'; e.target.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                  onMouseLeave={(e) => { e.target.style.color = '#b8b6b4'; e.target.style.backgroundColor = 'transparent'; }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* About */}
          <a href="#" style={{
            display: 'block',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#b8b6b4',
            textDecoration: 'none',
          }}>About</a>

          {/* Support */}
          <a href="#" style={{
            display: 'block',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#b8b6b4',
            textDecoration: 'none',
          }}>Support</a>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Search */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                backgroundColor: 'rgba(49,98,130,0.4)',
                border: '1px solid #214559',
                color: '#c6d4df',
                fontSize: '12px',
                padding: '5px 10px',
                width: '220px',
                borderRadius: '3px 0 0 3px',
                outline: 'none',
              }}
            />
            <button style={{
              backgroundColor: 'rgba(49,98,130,0.6)',
              border: '1px solid #214559',
              borderLeft: 'none',
              padding: '5px 10px',
              borderRadius: '0 3px 3px 0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}>
              <svg style={{ width: '14px', height: '14px', fill: '#8f98a0' }} viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Breadcrumb bar */}
      <div style={{
        backgroundColor: 'rgba(27,40,56,0.95)',
        borderBottom: '1px solid rgba(42,71,94,0.4)',
      }}>
        <div style={{
          maxWidth: '940px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 8px',
          fontSize: '11px',
        }}>
          <a href="#" style={{ color: '#8f98a0', textDecoration: 'none' }}>All Games</a>
          <span style={{ color: '#556772' }}>&gt;</span>
          <a href="#" style={{ color: '#8f98a0', textDecoration: 'none' }}>Action Games</a>
          <span style={{ color: '#556772' }}>&gt;</span>
          <a href="#" style={{ color: '#8f98a0', textDecoration: 'none' }}>Behaviour Interactive Inc. Franchise</a>
          <span style={{ color: '#556772' }}>&gt;</span>
          <span style={{ color: '#ffffff' }}>Dead by Daylight</span>
        </div>
      </div>
    </header>
  );
}
