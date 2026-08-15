import { useState } from 'react';

const media = [
  {
    type: 'image',
    src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_9487ddb709c1e498032465a8e29e2afddeb47b54.600x338.jpg?t=1784216454',
    thumb: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_9487ddb709c1e498032465a8e29e2afddeb47b54.116x65.jpg?t=1784216454',
  },
  {
    type: 'image',
    src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_1f961be1901bc093560a221e2e0b7aa7f8443aae.600x338.jpg?t=1784216454',
    thumb: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_1f961be1901bc093560a221e2e0b7aa7f8443aae.116x65.jpg?t=1784216454',
  },
  {
    type: 'image',
    src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_b44628e90f37ae54e5ca956a9af7d6e3f82f8c71.600x338.jpg?t=1784216454',
    thumb: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_b44628e90f37ae54e5ca956a9af7d6e3f82f8c71.116x65.jpg?t=1784216454',
  },
  {
    type: 'image',
    src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_0a0a3ca51cd8c66d8cdcbf807c5e2c18b4e53562.600x338.jpg?t=1784216454',
    thumb: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_0a0a3ca51cd8c66d8cdcbf807c5e2c18b4e53562.116x65.jpg?t=1784216454',
  },
  {
    type: 'image',
    src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_36f8c81f3a3a41b6a1fa1068dc35a7a3f962cee4.600x338.jpg?t=1784216454',
    thumb: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/ss_36f8c81f3a3a41b6a1fa1068dc35a7a3f962cee4.116x65.jpg?t=1784216454',
  },
];

const fallbackImage = 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/header.jpg?t=1784216454';

export default function MediaCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hoveredArrow, setHoveredArrow] = useState(null);

  const handleSelect = (index) => {
    if (index === activeIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsTransitioning(false);
    }, 150);
  };

  const handlePrev = () => {
    handleSelect(activeIndex === 0 ? media.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    handleSelect(activeIndex === media.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Main display */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000000',
        marginBottom: '2px',
        aspectRatio: '16/9',
      }}>
        <img
          src={media[activeIndex].src}
          alt={`Dead by Daylight Screenshot ${activeIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.2s',
            opacity: isTransitioning ? 0 : 1,
          }}
          onError={(e) => { e.target.src = fallbackImage; }}
        />

        {/* Nav arrows */}
        <button
          onClick={handlePrev}
          onMouseEnter={() => setHoveredArrow('left')}
          onMouseLeave={() => setHoveredArrow(null)}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: '36px',
            backgroundColor: hoveredArrow === 'left' ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.2)',
            color: hoveredArrow === 'left' ? '#ffffff' : 'rgba(255,255,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          aria-label="Previous screenshot"
        >
          <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={handleNext}
          onMouseEnter={() => setHoveredArrow('right')}
          onMouseLeave={() => setHoveredArrow(null)}
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            width: '36px',
            backgroundColor: hoveredArrow === 'right' ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.2)',
            color: hoveredArrow === 'right' ? '#ffffff' : 'rgba(255,255,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          aria-label="Next screenshot"
        >
          <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Thumbnails strip */}
      <div style={{ display: 'flex', gap: '2px', height: '69px' }}>
        {media.map((item, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            style={{
              flex: 1,
              overflow: 'hidden',
              border: index === activeIndex ? '2px solid rgba(255,255,255,0.7)' : '2px solid transparent',
              filter: index === activeIndex ? 'brightness(1.1)' : 'brightness(0.5)',
              transition: 'all 0.2s',
              cursor: 'pointer',
              padding: 0,
              background: 'none',
            }}
            onMouseEnter={(e) => { if (index !== activeIndex) e.currentTarget.style.filter = 'brightness(0.85)'; }}
            onMouseLeave={(e) => { if (index !== activeIndex) e.currentTarget.style.filter = 'brightness(0.5)'; }}
          >
            <img
              src={item.thumb}
              alt={`Thumbnail ${index + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={(e) => { e.target.src = fallbackImage; }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
