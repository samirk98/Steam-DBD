import SteamHeader from '../components/SteamHeader';
import SteamFooter from '../components/SteamFooter';
import MediaCarousel from '../components/MediaCarousel';
import GameDetails from '../components/GameDetails';
import PurchaseArea from '../components/PurchaseArea';
import GameDescription from '../components/GameDescription';
import SystemRequirements from '../components/SystemRequirements';
import ReviewsSection from '../components/ReviewsSection';

export default function StorePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #1b2838 0%, #0e1a2b 100%)' }}>
      <SteamHeader />

      {/* Hero / Game Background Area */}
      <div
        style={{
          position: 'relative',
          backgroundImage: `url(https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/page_bg_generated_v6b.jpg?t=1784216454)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(27,40,56,0.6) 0%, rgba(27,40,56,0.85) 50%, #1b2838 100%)',
        }} />

        <div style={{
          position: 'relative',
          maxWidth: '940px',
          margin: '0 auto',
          padding: '16px 8px 0',
        }}>
          {/* Game Title */}
          <div style={{ marginBottom: '16px' }}>
            <h1 style={{
              fontSize: '26px',
              color: '#ffffff',
              fontWeight: '300',
              letterSpacing: '0.02em',
            }}>
              Dead by Daylight
            </h1>
          </div>

          {/* Main content: Two-column layout */}
          <div style={{ display: 'flex', gap: '16px' }}>
            {/* Left column - Media + Purchase */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <MediaCarousel />
              <PurchaseArea />
            </div>

            {/* Right column - Game Info Sidebar */}
            <div style={{ width: '324px', flexShrink: 0 }}>
              <GameDetails />
            </div>
          </div>
        </div>
      </div>

      {/* Below-the-fold content */}
      <div style={{ maxWidth: '940px', margin: '0 auto', padding: '0 8px 40px' }}>
        {/* About this game */}
        <GameDescription />

        {/* Feature banner */}
        <div style={{
          marginTop: '24px',
          background: 'linear-gradient(to right, rgba(26,58,92,0.5), transparent)',
          borderLeft: '3px solid #66c0f4',
          padding: '14px 16px',
          borderRadius: '0 3px 3px 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ fontSize: '28px' }}>🎃</div>
            <div>
              <h3 style={{ color: '#ffffff', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>10th Anniversary Event</h3>
              <p style={{ color: '#8f98a0', fontSize: '12px', lineHeight: '1.5' }}>
                Celebrate 10 years of Dead by Daylight with exclusive cosmetics, events, and new content!
              </p>
            </div>
          </div>
        </div>

        {/* Game details grid */}
        <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{
            backgroundColor: 'rgba(27,40,56,0.4)',
            border: '1px solid rgba(42,71,94,0.2)',
            borderRadius: '3px',
            padding: '14px',
          }}>
            <h3 style={{ fontSize: '11px', color: '#556772', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Game Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              {[
                { label: 'Title:', value: 'Dead by Daylight', isLink: false },
                { label: 'Genre:', value: 'Action', isLink: true },
                { label: 'Developer:', value: 'Behaviour Interactive Inc.', isLink: true },
                { label: 'Publisher:', value: 'Behaviour Interactive Inc.', isLink: true },
                { label: 'Franchise:', value: 'Dead by Daylight', isLink: true },
                { label: 'Release Date:', value: 'Jun 14, 2016', isLink: false },
              ].map(({ label, value, isLink }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8f98a0' }}>{label}</span>
                  <span style={{ color: isLink ? '#66c0f4' : '#c6d4df' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            backgroundColor: 'rgba(27,40,56,0.4)',
            border: '1px solid rgba(42,71,94,0.2)',
            borderRadius: '3px',
            padding: '14px',
          }}>
            <h3 style={{ fontSize: '11px', color: '#556772', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Languages</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px' }}>
              {['English', 'French', 'Italian', 'German', 'Spanish - Spain', 'Japanese', 'Korean', 'Portuguese - Brazil', 'Russian', 'Simplified Chinese'].map((lang) => (
                <div key={lang} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#8f98a0' }}>{lang}</span>
                  <div style={{ display: 'flex', gap: '14px' }}>
                    <span style={{ color: '#c6d4df', fontSize: '10px' }}>✓</span>
                    <span style={{ color: '#c6d4df', fontSize: '10px' }}>✓</span>
                    <span style={{ color: '#8f98a0', fontSize: '10px' }}>✓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Requirements */}
        <SystemRequirements />

        {/* Reviews */}
        <ReviewsSection />
      </div>

      <SteamFooter />
    </div>
  );
}
