import React from "react";

export default function Terms() {
  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '120px 20px', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '40px', letterSpacing: '-1px' }}>Terms of Service</h1>
        
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>1. Service Agreement</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            By adding Discord Guardian Bot to your server, you authorize the bot to monitor message events, delete malicious content, 
            and apply temporary timeouts to members flagged by our automated scoring engine.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>2. Automated Moderation</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            The bot uses a multi-signal algorithm to detect account compromises. While we aim for &lt;1% false positives, 
            moderation actions are automated. Admins can override or revoke any action via the `/guardian override` command.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', color: 'rgba(255,255,255,0.9)', marginBottom: '20px' }}>3. Limitation of Liability</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', fontSize: '16px' }}>
            Discord Guardian Bot is provided "as is". We are not responsible for messages missed during bot downtime or 
            unintended moderation actions caused by custom threshold configurations.
          </p>
        </section>

        <footer style={{ marginTop: '80px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '40px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>Last Updated: April 26, 2026</p>
        </footer>
      </div>
    </div>
  );
}
