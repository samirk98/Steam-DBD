export default function GameDescription() {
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
        About This Game
      </h2>

      <div style={{ fontSize: '13px', color: '#acb2b8', lineHeight: '1.7' }}>
        <p style={{ marginBottom: '16px' }}>
          <strong style={{ color: '#ffffff', fontSize: '15px' }}>Dead by Daylight</strong> is a multiplayer (4vs1) horror game where one player 
          takes on the role of the savage Killer, and the other four players play as Survivors, trying to escape the Killer and 
          avoid being caught and killed.
        </p>

        <p style={{ marginBottom: '16px' }}>
          Survivors play in third-person and have the advantage of better situational awareness. The Killer plays in first-person 
          and is more focused on their prey.
        </p>

        <p style={{ marginBottom: '16px' }}>
          The Survivors' goal in each encounter is to escape the Killing Ground without getting caught by the Killer - sounds 
          easier than it is, especially when the environment changes every time you play.
        </p>

        <h3 style={{ color: '#ffffff', fontSize: '14px', fontWeight: '500', marginBottom: '12px', marginTop: '20px' }}>Key Features:</h3>
        <ul style={{ listStyle: 'disc', paddingLeft: '22px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#8f98a0' }}>
          <li>
            <span style={{ color: '#c6d4df' }}>Survive Together... Or Not</span> - Survivors can either cooperate or be selfish. 
            Your chance of survival will vary depending on whether you work together as a team or if you go at it alone.
          </li>
          <li>
            <span style={{ color: '#c6d4df' }}>Where Am I?</span> - Each level is procedurally generated, so you'll never know 
            what to expect. Random spawn points mean you will never feel safe as the world changes every time you play.
          </li>
          <li>
            <span style={{ color: '#c6d4df' }}>A Feast for Killers</span> - Dead by Daylight draws from all corners of the 
            horror world. As a Killer you can play as anything from a powerful Slasher to terrifying paranormal entities.
          </li>
          <li>
            <span style={{ color: '#c6d4df' }}>Deeper and Deeper</span> - Each Killer and Survivor has their own deep 
            progression system and plenty of unlockables that can be customized to fit your personal strategy.
          </li>
          <li>
            <span style={{ color: '#c6d4df' }}>Real People, Real Fear</span> - The game isn't over for Survivors just 
            because they've been caught. They can be saved from the hook before the sacrifice is complete.
          </li>
        </ul>

        <div style={{
          backgroundColor: 'rgba(14,27,43,0.6)',
          border: '1px solid rgba(42,71,94,0.3)',
          borderRadius: '4px',
          padding: '16px',
          marginTop: '20px',
        }}>
          <h3 style={{ color: '#ffffff', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Iconic Characters</h3>
          <p style={{ color: '#8f98a0' }}>
            Play as iconic horror legends like <span style={{ color: '#c6d4df' }}>Michael Myers</span>, 
            <span style={{ color: '#c6d4df' }}> Ghostface</span>, <span style={{ color: '#c6d4df' }}>Pyramid Head</span>, 
            <span style={{ color: '#c6d4df' }}> Freddy Krueger</span>, <span style={{ color: '#c6d4df' }}>Leatherface</span>, 
            and many more. Each licensed character brings unique abilities, perks, and gameplay mechanics that stay true 
            to their source material.
          </p>
        </div>

        <div style={{
          backgroundColor: 'rgba(14,27,43,0.6)',
          border: '1px solid rgba(42,71,94,0.3)',
          borderRadius: '4px',
          padding: '16px',
          marginTop: '12px',
        }}>
          <h3 style={{ color: '#ffffff', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>10th Anniversary</h3>
          <p style={{ color: '#8f98a0' }}>
            Celebrating 10 years of Dead by Daylight! Join the community of over 60 million players worldwide. 
            New chapters, events, and content added regularly. The Entity's realm continues to grow with 
            new Killers, Survivors, Maps, and cosmetics.
          </p>
        </div>
      </div>
    </div>
  );
}
