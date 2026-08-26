# 🛡️ Discord Guardian Bot
## Product Requirements Document
**Version:** 1.0 | **Date:** April 26, 2026 | **Status:** Draft — Pending Review

---

| Field | Details |
|-------|---------|
| Document Title | Discord Guardian Bot — PRD |
| Version | 1.0 |
| Date | April 26, 2026 |
| Status | Draft — Pending Review |
| Owner | Server Admin / Bot Development Team |
| Audience | Developers, Server Admins, Moderators |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Background & Context](#2-background--context)
3. [Goals & Non-Goals](#3-goals--non-goals)
4. [User Personas](#4-user-personas)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Technical Architecture](#7-technical-architecture)
8. [User Stories](#8-user-stories)
9. [Edge Cases & Constraints](#9-edge-cases--constraints)
10. [Acceptance Criteria](#10-acceptance-criteria)
11. [Development Milestones](#11-development-milestones)
12. [Open Questions](#12-open-questions)
- [Appendix A: Required Discord Bot Permissions](#appendix-a-required-discord-bot-permissions)

---

## 1. Executive Summary

> **Problem Statement:** Discord server accounts are being compromised by hackers who use these trusted member accounts to spam malicious messages across every text channel. Because the messages originate from known members, standard trust filters do not stop them. Server admins require an automated solution that detects, deletes, and temporarily restricts compromised accounts in real time — with zero manual intervention.

The **Discord Guardian Bot** is a server-hosted Discord bot that monitors all text channels for spam and compromise indicators, automatically deletes offending messages, issues timeouts to suspected compromised accounts, and logs all actions for moderator review.

---

## 2. Background & Context

### 2.1 The Threat Landscape

- Hackers compromise Discord accounts via phishing links, token stealers, or credential stuffing.
- Compromised accounts send mass spam (crypto scams, NSFW links, phishing URLs) to all channels.
- Messages appear to come from trusted members, bypassing human suspicion.
- Manual moderation is too slow — damage spreads within seconds.
- Discord's built-in AutoMod does not have deep behavioral analysis for member-account spam bursts.

### 2.2 Why a Custom Bot?

- Discord's native AutoMod lacks per-account rate-limit intelligence.
- No native capability to cross-reference message velocity + content patterns simultaneously.
- A custom bot allows server-specific tuning and full audit logging.

---

## 3. Goals & Non-Goals

### 3.1 Goals

- Automatically detect spam behavior from any server member account.
- Delete spam messages from all text channels within seconds of detection.
- Apply a configurable timeout to the compromised account immediately.
- Notify server admins/moderators via a dedicated alert channel.
- Maintain a full audit log of all moderation actions.
- Provide dashboard commands for admins to review recent incidents.

### 3.2 Non-Goals

- The bot will **NOT** ban accounts permanently (timeout only, to protect legitimate users who regain access).
- The bot will **NOT** moderate voice channels.
- The bot will **NOT** replace a full moderation team for complex disputes.
- The bot will **NOT** scan DMs or private threads.

---

## 4. User Personas

| Persona | Role | Primary Need |
|---------|------|-------------|
| **Server Admin** | Owns the Discord server, manages bot config | Full control over thresholds, whitelist, and log channel |
| **Moderator** | Day-to-day moderation staff | Receive instant alerts, review and override bot actions |
| **Regular Member** | Trusted community member | Be protected from spam; not be falsely flagged |
| **Compromised Account** | (Victim) Hacked member account | Be stopped quickly; receive instructions to secure their account |

---

## 5. Functional Requirements

### FR-01 — Message Monitoring

- The bot **MUST** monitor all text channels in the server in real time.
- Monitoring must cover: guild text channels, announcement channels, and forum channels (new posts).
- Bot must be resilient to temporary Discord API rate limits and reconnect automatically.

---

### FR-02 — Spam & Compromise Detection

> **Detection Engine:** The bot uses a multi-signal scoring model. When a member's cumulative score exceeds a configurable threshold within a rolling time window, the account is flagged as compromised.

| Signal | Trigger Condition | Score Weight |
|--------|------------------|-------------|
| Message Rate | 5+ messages in 10 seconds from same user | High |
| Cross-Channel Flood | Same/similar message in 3+ channels within 15 seconds | Critical |
| Identical Content Repeat | Same message sent 3+ times in any channel | High |
| Suspicious URL | Message contains known phishing/scam domain patterns | High |
| Mention Spam | @everyone, @here, or mass @user mentions | Medium |
| Keyword Match | Configurable banned keyword/regex list | Medium |
| New Account Flag | Account age < 7 days sending rapid messages | Medium |

---

### FR-03 — Automated Message Deletion

- On detection, the bot **MUST** delete ALL messages from the flagged user in the current detection window.
- The bot **MUST** attempt to delete messages across all channels where they were posted.
- Deletion must occur within **3 seconds** of threshold breach under normal API conditions.
- If a message cannot be deleted (already deleted, missing permissions), the bot must log the failure and continue.

---

### FR-04 — Automatic Timeout

- On detection, the bot **MUST** apply a Discord timeout to the flagged member.
- Default timeout duration: **60 minutes** (configurable by admin: 15 min – 24 hrs).
- The timeout reason MUST be logged as:
  > *"Auto-timeout: Suspected account compromise. Contact admin to appeal."*
- The bot **MUST** send a DM to the timed-out user explaining the action and steps to secure their account.

---

### FR-05 — Admin Alert System

- The bot **MUST** post a detailed incident report to a configurable `#mod-alerts` channel.
- The alert **MUST** include:
  - Flagged username + user ID
  - Timestamp of detection
  - Channels affected
  - Number of messages deleted
  - Detection signals triggered
  - Timeout duration applied
  - Link to full audit log entry
- Admins must be able to react with ✅ (confirm) or ❌ (false positive — revoke timeout).

---

### FR-06 — Whitelist

- Admins **MUST** be able to whitelist specific users, roles, or bots from detection.
- Whitelisted accounts are excluded from all scoring and moderation actions.

---

### FR-07 — Admin Slash Commands

| Command | Description | Permission |
|---------|-------------|-----------|
| `/guardian config threshold <score>` | Set detection score threshold | Admin only |
| `/guardian config timeout <minutes>` | Set auto-timeout duration | Admin only |
| `/guardian config logchannel <#channel>` | Set alert/log channel | Admin only |
| `/guardian whitelist add <@user>` | Add user to whitelist | Admin only |
| `/guardian whitelist remove <@user>` | Remove user from whitelist | Admin only |
| `/guardian incidents` | Show last 10 incidents | Admin / Mod |
| `/guardian status` | Show bot health and config summary | Admin / Mod |
| `/guardian override <@user> revoke` | Revoke a timeout (false positive) | Admin / Mod |
| `/guardian pause <minutes>` | Temporarily pause detection (for events) | Admin only |

---

### FR-08 — Audit Logging

- All moderation actions **MUST** be written to a local **JSON log file** (no database required).
- A new log file is created per day: `logs/YYYY-MM-DD.json`.
- Log entries **MUST** include: event type, user ID, username, channel IDs, message content snippets, signals triggered, action taken, timestamp, and acting moderator (if manual override).
- Logs must be queryable via `/guardian incidents` command.
- Log files older than **30 days** are automatically deleted on bot startup.

---

## 6. Non-Functional Requirements

| Category | Requirement |
|----------|------------|
| **Performance** | Detection-to-action latency < 3 seconds under normal Discord API conditions |
| **Availability** | Bot must auto-restart on crash; uptime target ≥ 99.5% |
| **Scalability** | Must handle servers with up to 100,000 members and 500 channels |
| **Security** | Bot token must never be exposed; use environment variables only |
| **Permissions** | Requires: Manage Messages, Moderate Members, Send Messages, Read Message History, View Channels |
| **False Positive Rate** | Target < 1% false positive rate with default thresholds |
| **Privacy** | Message content stored in JSON log files for 30 days maximum, then auto-deleted on startup |

---

## 7. Technical Architecture

### 7.1 Technology Stack

| Component | Technology | Justification |
|-----------|-----------|---------------|
| Bot Framework | discord.js v14 (Node.js) | Most mature Discord library; full API coverage |
| Language | TypeScript | Type safety for complex event handling |
| Storage | In-memory cache (Map/TTL) + JSON flat files | No database needed; lightweight and zero-dependency |
| Hosting | VPS (Ubuntu) or Railway / Fly.io | 24/7 uptime; bot must stay online |
| Process Manager | PM2 | Auto-restart on crash; log rotation |
| Config Management | Environment variables (.env) | Secure token management |

---

### 7.2 High-Level Detection Pipeline

```
Message Received (messageCreate event)
        │
        ▼
  Whitelist Check ──── Whitelisted? ──► IGNORE
        │
        ▼
  Score Against Signals
  (Rate, Content, URL, Mentions, Keywords)
        │
        ▼
  Score ≥ Threshold?
        │
   YES  │  NO
        │──────────────► Monitor & Reset Window
        ▼
  ┌─────────────────────────────┐
  │   ENFORCEMENT PIPELINE      │
  │  1. Delete all spam messages│
  │  2. Apply Discord timeout   │
  │  3. Send DM to user         │
  │  4. Post alert to mod ch.   │
  │  5. Write to audit log      │
  └─────────────────────────────┘
        │
        ▼
  Admin Reviews Alert
  ✅ Confirm  │  ❌ False Positive → Revoke Timeout
```

### 7.3 Folder Structure

```
discord-guardian-bot/
├── src/
│   ├── index.ts              # Bot entry point
│   ├── events/
│   │   ├── messageCreate.ts  # Main message listener
│   │   └── guildMemberAdd.ts # New member tracking
│   ├── detection/
│   │   ├── scorer.ts         # Multi-signal scoring engine
│   │   ├── signals.ts        # Individual signal definitions
│   │   └── windowCache.ts    # Rolling time window cache
│   ├── enforcement/
│   │   ├── deleteMessages.ts # Bulk message deletion
│   │   ├── timeout.ts        # Apply/revoke timeouts
│   │   └── notify.ts         # DM + mod alert sender
│   ├── commands/             # Slash command handlers
│   ├── logs/                  # JSON audit log files (daily)
│   └── config.ts             # Config loader
├── .env                      # BOT_TOKEN, GUILD_ID, etc.
├── package.json
└── tsconfig.json
```

---

## 8. User Stories

| ID | As a... | I want to... | So that... |
|----|---------|-------------|-----------|
| US-01 | Server Admin | Configure spam threshold and timeout duration | The bot fits my server's activity level |
| US-02 | Server Admin | Receive an instant alert when a member is timed out | I can review and appeal if needed |
| US-03 | Moderator | See all messages the bot deleted in an incident | I understand what was detected |
| US-04 | Moderator | Revoke a false-positive timeout with one command | Innocent users aren't penalized |
| US-05 | Regular Member | Know if my account is compromised and timed out | I can take steps to secure my account |
| US-06 | Server Admin | Whitelist bots and staff roles | They are never falsely flagged |
| US-07 | Server Admin | View the last 10 incidents on demand | I have a clear moderation history |

---

## 9. Edge Cases & Constraints

- **Rate-limited deletions:** Discord allows bulk deletion only for messages < 14 days old. Older messages must be deleted one by one (slower, but required).
- **Bot offline window:** If the bot is offline during an attack, missed messages will not be retroactively deleted. Bot must alert admins on reconnect.
- **Cascading timeouts:** If a user is already timed out when re-flagged, the bot **MUST** extend the existing timeout rather than create a conflict.
- **Bot token compromise:** If the bot's own token is stolen, an attacker could abuse moderation. A token rotation runbook must be documented.
- **Event false positives:** Admins hosting giveaways or events may trigger detection due to burst activity. Use `/guardian pause <minutes>` to temporarily suspend detection.
- **High-traffic servers:** In very large servers (50k+ members), the rolling window cache must be memory-efficient (use TTL-based eviction).

---

## 10. Acceptance Criteria

| ID | Criteria | Pass Condition |
|----|----------|---------------|
| AC-01 | Spam detection triggers correctly | 10 identical messages from one user in 10 sec → flagged |
| AC-02 | Messages deleted from all channels | All spam messages removed within 3 seconds |
| AC-03 | Timeout applied correctly | Flagged user cannot send messages for configured duration |
| AC-04 | DM sent to user | User receives DM explaining timeout reason and recovery steps |
| AC-05 | Mod alert posted | Full incident report appears in mod-alerts channel instantly |
| AC-06 | False positive revoke works | `/guardian override revoke` removes timeout in < 5 seconds |
| AC-07 | Whitelist respected | Whitelisted user sending 20 messages in 5 sec is NOT flagged |
| AC-08 | Audit log written | All actions queryable via `/guardian incidents` |
| AC-09 | Bot auto-restarts | Bot returns online within 30 seconds of simulated crash |
| AC-10 | Config changes persist | Config changes survive bot restart |

---

## 11. Development Milestones

| Phase | Deliverable | Target |
|-------|-------------|--------|
| **Phase 1** | Bot setup, message event listener, basic rate-limit detection | Week 1 |
| **Phase 2** | Multi-signal scoring engine, message deletion, timeout enforcement | Week 2 |
| **Phase 3** | DM notification, mod alert channel, whitelist system | Week 3 |
| **Phase 4** | Admin slash commands, audit logging, `/guardian incidents` | Week 4 |
| **Phase 5** | Testing, false-positive tuning, documentation, deployment | Week 5 |

---

## 12. Open Questions

- [ ] Should the bot support multi-server (one bot, many guilds) or single-server deployment only in v1?
- [ ] Should repeat offenders (3rd+ incident) receive a longer timeout or a ban recommendation?
- [ ] Should the bot integrate with a web dashboard for log viewing, or is Discord-native sufficient?
- [ ] Do we want ML-based content classification in a future v2?
- [ ] Should incident alerts support a "snooze" reaction for low-priority false positives?

---

## Appendix A: Required Discord Bot Permissions

| Permission | Why Needed |
|-----------|-----------|
| Read Messages / View Channels | Monitor all text channels for spam |
| Read Message History | Access recent messages for bulk deletion |
| Manage Messages | Delete spam messages from any channel |
| Moderate Members | Apply and revoke timeouts on members |
| Send Messages | Post alerts to mod channel |
| Send Messages in Threads | Monitor and respond in thread channels |
| Embed Links | Send rich incident report embeds in mod alerts |

> **Invite URL scope required:** `bot` + `applications.commands`

---

*This document is for internal planning purposes only. All features are subject to change based on Discord API limitations and community feedback.*
