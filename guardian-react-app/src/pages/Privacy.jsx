import React from "react";

export default function Privacy() {
  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '120px 20px', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '40px', letterSpacing: '-1px' }}>Privacy Policy</h1>
        
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>1. Data Collection</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            Discord Guardian Bot monitors message metadata and content snippets in real-time to detect spam and account compromises. 
            We only collect data necessary for security enforcement, including User IDs, message timestamps, and triggered detection signals.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>2. Data Retention</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            All moderation logs are stored locally in daily JSON files. To ensure your privacy, logs older than 30 days are automatically 
            deleted on bot startup. We do not maintain long-term databases of your message history.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>3. Data Security</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            Logs are stored on the server hosting the bot and are only accessible to authorized server administrators via specific 
            slash commands. We do not sell or share your data with third parties.
          </p>
        </section>

        <footer style={{ marginTop: '80px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '40px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>Last Updated: April 26, 2026</p>
        </footer>
      </div>
    </div>
  );
}
