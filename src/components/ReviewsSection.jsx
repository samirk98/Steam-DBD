export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      username: 'SurvivorMain2024',
      avatar: '🎮',
      hoursPlayed: '2,847',
      recommended: true,
      posted: 'Posted: June 15',
      content: 'After nearly 3000 hours, this game still manages to give me heart attacks. Every match is different, every killer brings unique terror. The community is passionate (sometimes too much) but the core gameplay loop is genuinely one of the best in gaming. The constant updates and new chapters keep things fresh.',
      helpful: 342,
      funny: 28,
    },
    {
      id: 2,
      username: 'HorrorFanatic',
      avatar: '👻',
      hoursPlayed: '856',
      recommended: true,
      posted: 'Posted: June 10',
      content: 'Best asymmetric horror game on the market. The feeling of being chased by a killer while your heart pounds is unmatched. Playing as killer is equally fun - the power fantasy of hunting survivors is incredible. Would recommend to anyone who loves horror.',
      helpful: 156,
      funny: 12,
    },
    {
      id: 3,
      username: 'CasualGamer99',
      avatar: '🎲',
      hoursPlayed: '423',
      recommended: true,
      posted: 'Posted: June 8',
      content: 'Great game with friends! The learning curve can be steep and the community can be toxic at times, but once you get past that, it\'s an incredibly rewarding experience. The licensed characters (Myers, Ghostface, Pyramid Head) are amazing fan service.',
      helpful: 89,
      funny: 5,
    },
  ];

  return (
    <div style={{ marginTop: '28px' }}>
      {/* Review summary header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
        borderBottom: '1px solid rgba(42,71,94,0.5)',
        paddingBottom: '8px',
      }}>
        <h2 style={{ fontSize: '14px', color: '#ffffff', fontWeight: '400', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Customer Reviews
        </h2>
      </div>

      {/* Overall review score */}
      <div style={{
        backgroundColor: 'rgba(14,27,43,0.5)',
        borderRadius: '4px',
        padding: '18px',
        marginBottom: '18px',
        border: '1px solid rgba(42,71,94,0.2)',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '11px', color: '#556772', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '5px' }}>
              Overall Reviews:
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#66c0f4', fontSize: '14px', fontWeight: '500' }}>Very Positive</span>
              <span style={{ fontSize: '11px', color: '#8f98a0' }}>(654,571 reviews)</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '11px', color: '#556772', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '5px' }}>
              Recent Reviews:
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#66c0f4', fontSize: '14px', fontWeight: '500' }}>Very Positive</span>
              <span style={{ fontSize: '11px', color: '#8f98a0' }}>(3,218 reviews)</span>
            </div>
          </div>
        </div>

        {/* Review histogram bar */}
        <div style={{ marginTop: '18px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            flex: 1,
            height: '8px',
            backgroundColor: 'rgba(42,71,94,0.4)',
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <div style={{ height: '100%', width: '82%', backgroundColor: '#66c0f4', borderRadius: '4px' }} />
          </div>
          <span style={{ fontSize: '11px', color: '#8f98a0', whiteSpace: 'nowrap' }}>82% positive</span>
        </div>
      </div>

      {/* Individual reviews */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {reviews.map((review) => (
          <div
            key={review.id}
            style={{
              backgroundColor: 'rgba(14,27,43,0.4)',
              borderRadius: '4px',
              padding: '14px',
              border: '1px solid rgba(42,71,94,0.1)',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(26,58,92,0.3)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(14,27,43,0.4)'; }}
          >
            <div style={{ display: 'flex', gap: '14px' }}>
              {/* Avatar */}
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '4px',
                backgroundColor: 'rgba(42,71,94,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                flexShrink: 0,
              }}>
                {review.avatar}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                {/* User info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                  <span style={{ color: '#66c0f4', fontSize: '12px', fontWeight: '500' }}>{review.username}</span>
                  <span style={{ fontSize: '10px', color: '#556772' }}>{review.hoursPlayed} hrs on record</span>
                </div>

                {/* Recommendation */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  {review.recommended ? (
                    <>
                      <svg style={{ width: '16px', height: '16px', color: '#66c0f4' }} viewBox="0 0 16 16" fill="currentColor">
                        <path d="M6.956 1.745C7.021.81 7.908.087 8.864.325l.261.066c.463.116.874.456 1.012.965.22.816.533 2.511.062 4.51a9.84 9.84 0 0 1 .443-.051c.713-.065 1.669-.072 2.516.21.518.173.994.681 1.2 1.273.184.532.16 1.162-.234 1.733.058.119.103.242.138.363.077.27.113.567.113.856 0 .289-.036.586-.113.856-.039.135-.09.273-.16.404.169.387.107.819-.003 1.148a3.163 3.163 0 0 1-.488.901c.054.152.076.312.076.465 0 .305-.089.625-.253.912C13.1 15.522 12.437 16 11.5 16H8c-.605 0-1.07-.081-1.466-.218a4.82 4.82 0 0 1-.97-.484l-.048-.03c-.504-.307-.999-.609-2.068-.722C2.682 14.464 2 13.846 2 13V9c0-.85.685-1.432 1.357-1.615.849-.232 1.574-.787 2.132-1.41.56-.627.914-1.28 1.039-1.639.199-.575.356-1.539.428-2.59z"/>
                      </svg>
                      <span style={{ color: '#66c0f4', fontSize: '12px' }}>Recommended</span>
                    </>
                  ) : (
                    <>
                      <svg style={{ width: '16px', height: '16px', color: '#b94a48' }} viewBox="0 0 16 16" fill="currentColor">
                        <path d="M6.956 14.534c.065.936.952 1.659 1.908 1.42l.261-.065a1.378 1.378 0 0 0 1.012-.965c.22-.816.533-2.512.062-4.51.136.02.285.037.443.051.713.065 1.669.071 2.516-.211.518-.173.994-.68 1.2-1.272a1.896 1.896 0 0 0-.234-1.734c.058-.118.103-.242.138-.362.077-.27.113-.568.113-.857 0-.288-.036-.585-.113-.856a2.094 2.094 0 0 0-.16-.403c.169-.387.107-.82-.003-1.149a3.162 3.162 0 0 0-.488-.9c.054-.153.076-.313.076-.466a1.65 1.65 0 0 0-.253-.912C13.1.757 12.437.28 11.5.28H8c-.605 0-1.07.08-1.466.217a4.823 4.823 0 0 0-.97.485l-.048.029c-.504.308-.999.61-2.068.723C2.682 1.815 2 2.434 2 3.279v4c0 .851.685 1.433 1.357 1.616.849.232 1.574.787 2.132 1.41.56.626.914 1.28 1.039 1.638.199.575.356 1.54.428 2.591z"/>
                      </svg>
                      <span style={{ color: '#b94a48', fontSize: '12px' }}>Not Recommended</span>
                    </>
                  )}
                </div>

                {/* Posted date */}
                <div style={{ fontSize: '10px', color: '#556772', marginBottom: '8px' }}>{review.posted}</div>

                {/* Review text */}
                <p style={{ fontSize: '12px', color: '#acb2b8', lineHeight: '1.6', marginBottom: '12px' }}>
                  {review.content}
                </p>

                {/* Helpful count */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '10px', color: '#556772' }}>
                  <span>{review.helpful} people found this review helpful</span>
                  <span>{review.funny} people found this review funny</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See all reviews link */}
      <div style={{ marginTop: '18px', textAlign: 'center' }}>
        <a href="#" style={{ fontSize: '12px', color: '#66c0f4', textDecoration: 'none' }}>
          See all 654,571 reviews →
        </a>
      </div>
    </div>
  );
}
