import React from "react";

const commands = [
  { name: "/guardian set-spam-limit", description: "Configure threat sensitivity threshold (1–10 scale, lower = stricter detection)" },
  { name: "/guardian set-mute-time", description: "Set auto-timeout duration in minutes (default: 60 minutes)" },
  { name: "/guardian set-log-channel", description: "Designate the mod-alerts channel for real-time incident reports" },
  { name: "/guardian whitelist-add", description: "Exempt a user or role from all threat scoring and auto-moderation" },
  { name: "/guardian whitelist-remove", description: "Revoke whitelist status and re-enable threat monitoring for a user" },
  { name: "/guardian mute-user", description: "Instantly server-mute a user with a single slash command" },
  { name: "/guardian unmute-user", description: "Remove an active server mute from a user immediately" },
  { name: "/guardian timeout-user", description: "Apply a Discord timeout to any user manually with configurable duration" },
  { name: "/guardian remove-timeout", description: "Revoke a timeout instantly — ideal for reversing false positives" },
  { name: "/guardian purge-user", description: "Bulk-delete a user's recent messages across all server channels" },
  { name: "/guardian pause-bot", description: "Temporarily disable threat detection (set to 0 to resume monitoring)" },
  { name: "/guardian show-logs", description: "Retrieve the last 10 spam incidents with full threat score breakdowns" },
  { name: "/guardian status", description: "View bot status, current settings, and active protection configuration" },
];

export default function Commands() {
  return (
    <div id="commands" className="framer-1kpog3i" data-framer-name="Commands" style={{ padding: '80px 20px' }}>
      <div
        className="framer-1yz3aoe"
        data-framer-component-type="RichTextContainer"
        style={{
          transform: `none`,
        }}
      >
        <p
          className="framer-text framer-styles-preset-1udj698"
          data-styles-preset="bNWIfpA4K"
        >
          Discord Anti-Spam Bot Commands — Full Slash Command Reference
        </p>
      </div>
      <div 
        className="framer-1j5deki" 
        style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px', 
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 0'
        }}
      >
        {commands.map((cmd, index) => (
          <div 
            key={index} 
            className="framer-1fybpby" 
            data-border="true" 
            style={{ 
              height: 'auto', 
              minHeight: '140px', 
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxSizing: 'border-box'
            }}
          >
            <div className="framer-1qew4r" style={{ padding: '0px', width: '100%' }}>
              <div
                className="framer-yeeehg"
                data-framer-component-type="RichTextContainer"
                style={{
                  transform: `none`,
                  width: '100%'
                }}
              >
                <p
                  style={{
                    "--font-selector": `RlM7U2F0b3NoaS1ib2xk`,
                    "--framer-font-family": `'Satoshi', 'Satoshi Placeholder', sans-serif`,
                    "--framer-font-weight": `700`,
                    "--framer-letter-spacing": `0px`,
                    "--framer-text-alignment": `left`,
                    "--framer-text-color": `rgb(255, 255, 255)`,
                    fontSize: '17px',
                    lineHeight: '1.2em',
                    marginBottom: '8px',
                    whiteSpace: 'normal',
                    wordBreak: 'break-word',
                    overflowWrap: 'anywhere'
                  }}
                  className="framer-text"
                >
                  {cmd.name}
                </p>
                <p
                  style={{
                    "--font-selector": `R0Y7SW50ZXItcmVndWxhcg==`,
                    "--framer-font-family": `'Inter', sans-serif`,
                    "--framer-font-size": `13px`,
                    "--framer-text-color": `rgba(255, 255, 255, 0.6)`,
                    "--framer-line-height": `1.5em`,
                    whiteSpace: 'normal',
                    wordBreak: 'break-word',
                    overflowWrap: 'anywhere'
                  }}
                  className="framer-text"
                >
                  {cmd.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
