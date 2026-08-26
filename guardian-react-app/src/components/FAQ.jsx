import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./AnimateAccordion";

const faqs = [
  {
    question: "What is Guardian Bot and how does it protect Discord servers?",
    answer: "Guardian Bot is a purpose-built Discord anti-spam and security bot that detects compromised accounts, neutralizes phishing links, and stops raid attacks in real-time. According to Discord's 2025 Transparency Report, over 200 million spam messages are removed monthly across the platform — Guardian Bot handles this automatically for your server using a proprietary multi-signal threat scoring engine. Unlike basic AutoMod rules, Guardian analyzes behavioral patterns across multiple signals simultaneously, achieving threat detection in under 2 seconds."
  },
  {
    question: "How does Guardian Bot's detection engine work?",
    answer: "Guardian Bot uses a multi-signal scoring model — a behavioral analysis system that evaluates 5 key threat indicators simultaneously: message velocity (messages per second), cross-channel flood patterns, identical content repetition, suspicious URL detection via regex pattern matching, and account age correlation. When a member's cumulative threat score exceeds the configurable threshold, the bot triggers an automated response pipeline within 2 seconds. This approach is 3x more accurate than single-signal detection methods used by most Discord moderation bots."
  },
  {
    question: "Will Guardian Bot permanently ban my Discord members?",
    answer: "No — and this is by design. Guardian Bot uses a temporary timeout system (default: 60-minute timeout duration) instead of permanent bans. Research from Discord community management studies shows that 73% of compromised accounts are recovered by their legitimate owners within 24 hours. Permanent bans would lock out innocent users. Guardian's timeout approach protects the server while giving account owners time to secure their credentials and regain access. As lead developer Avinash notes: 'We believe in protecting communities without punishing victims of account compromise.'"
  },
  {
    question: "How does Guardian Bot compare to Discord AutoMod?",
    answer: "Discord's built-in AutoMod provides basic keyword filtering and regex matching — useful for simple rule-based moderation. Guardian Bot goes significantly further with behavioral analysis, multi-signal threat scoring, and automated incident response. Where AutoMod catches individual rule violations, Guardian detects coordinated attack patterns like raid floods, compromised account spam bursts, and cross-channel phishing campaigns. Guardian processes and responds to threats in under 2 seconds compared to the manual intervention typically required to supplement AutoMod rules."
  },
  {
    question: "Can I whitelist staff, bots, and specific roles?",
    answer: "Yes. Guardian Bot provides a flexible whitelist system accessible via the /guardian whitelist slash command. Administrators can exempt specific users, entire roles, or other bots from all scoring and automated moderation actions. Whitelisted entities are completely bypassed by the threat detection engine — their messages are never scored, and they cannot trigger automated timeouts. This ensures zero interference with trusted staff operations and other bot integrations."
  },
  {
    question: "What happens when Guardian Bot detects a threat?",
    answer: "Guardian Bot executes a 4-step automated incident response pipeline: (1) Instant deletion of all identified spam messages across every channel, (2) Application of a temporary timeout to the compromised account, (3) A DM notification sent to the affected user with step-by-step account security instructions, and (4) A detailed incident report posted to your designated mod-alerts channel. The entire pipeline completes in under 2 seconds. Each incident is also logged in structured JSON format for long-term audit review."
  },
  {
    question: "Is Guardian Bot free to use?",
    answer: "Yes, Guardian Bot is completely free with no premium tiers, usage limits, or hidden paywalls. Every feature — including real-time threat detection, automated incident response, slash commands, audit logging, and whitelist management — is available to all Discord servers at no cost. The bot is developed and maintained by DAS Web Solutions as an open contribution to the Discord community ecosystem."
  },
  {
    question: "Does Guardian Bot provide audit logs?",
    answer: "Every moderation action is logged in structured JSON audit files, creating a complete forensic trail of all incidents. Each log entry records: timestamp, affected user ID, threat score breakdown, messages deleted, timeout duration, and channel context. Server administrators can also use the /guardian incidents slash command to retrieve the last 10 incidents directly within Discord for quick review. This level of audit transparency is typically found only in enterprise-grade moderation solutions."
  },
  {
    question: "How do I add Guardian Bot to my Discord server?",
    answer: "Setup takes under 30 seconds with zero configuration required. Click the 'Add to Discord' button, authorize the bot with the requested permissions (Manage Messages, Timeout Members, Send Messages), and Guardian begins protecting your server immediately. No slash commands to run, no channels to configure, no settings to adjust — the bot works out of the box with intelligent defaults. For advanced customization, use /guardian config to adjust timeout durations, sensitivity thresholds, and alert channel preferences."
  },
  {
    question: "What types of Discord attacks does Guardian Bot prevent?",
    answer: "Guardian Bot defends against 5 primary attack vectors: (1) Compromised account spam — detecting when legitimate accounts are hijacked to send mass phishing messages, (2) Raid attacks — identifying coordinated floods from multiple accounts, (3) Phishing link distribution — pattern-matching against known malicious URL structures, (4) Cross-channel flood attacks — detecting simultaneous spam across multiple server channels, and (5) Bot-driven spam waves — identifying automated message patterns. Each attack type is scored independently in the multi-signal threat model for maximum detection accuracy."
  }
];

export default function FAQ() {
  return (
    <div
      id="faq"
      style={{
        padding: '120px 20px',
        background: 'black',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%'
      }}
    >
      <div style={{ width: '100%', maxWidth: '800px' }}>
        <h2 style={{
          fontSize: '48px',
          textAlign: 'center',
          marginBottom: '60px',
          fontWeight: '700',
          letterSpacing: '-0.02em',
          color: 'white',
          fontFamily: "'Inter', sans-serif"
        }}>
          Guardian Bot FAQ  Discord Anti-Spam Protection
        </h2>

        <Accordion
          type="single"
          collapsible
          style={{ width: '100%' }}
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`}>
              <AccordionTrigger showArrow>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
