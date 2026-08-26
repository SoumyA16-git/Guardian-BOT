import React from "react";

export default function Security() {
  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '120px 20px', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '40px', letterSpacing: '-1px' }}>Security Standards</h1>
        
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>1. Zero-Database Architecture</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            To minimize security risks, Discord Guardian Bot uses an in-memory cache and local JSON files instead of an external database. 
            This ensures that your server's metadata never leaves your hosting environment.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>2. Role-Based Access</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            The bot strictly enforces Discord's native permissions. Admin commands like `/guardian config` are locked to 
            users with Administrator privileges, ensuring only trusted staff can modify security thresholds.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>3. Real-Time Detection</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            Our multi-signal scoring pipeline analyzes message velocity, cross-channel floods, and phishing patterns simultaneously. 
            This allows for an enforcement latency of less than 3 seconds, stopping attacks before they spread community-wide.
          </p>
        </section>

        <footer style={{ marginTop: '80px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '40px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>Last Updated: April 26, 2026</p>
        </footer>
      </div>
    </div>
  );
}
