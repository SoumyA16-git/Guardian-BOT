# Guardian BOT Architecture (Brain.md)

## 📌 Project Overview
Guardian BOT is a Discord anti-spam and moderation bot written in TypeScript. It monitors server channels for spam messages, evaluates messages using a point-based scoring system, and executes automated enforcement actions (deleting messages, timing out users, sending alerts) when a threshold is breached.

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Language**: TypeScript
- **Discord API**: `discord.js` (v14)
- **Database**: Supabase (PostgreSQL) for storing guild settings.
- **Web Server**: Express.js (used purely as a keep-alive endpoint for shared hosting).

## 📂 Directory Structure
- `/src`
  - `index.ts`: Application entry point. Handles Discord client login, global slash command registration, and express keep-alive server.
  - `config.ts`: Loads and caches guild configurations from Supabase. Handles global env variables and bot pause states.
  - `/commands`: Contains Slash Command definitions (`definitions.ts`).
  - `/detection`: Core spam detection logic.
    - `scorer.ts`: The main pipeline entry (`processMessageDetection`), adds score and triggers enforcement if threshold is crossed.
    - `signals.ts`: Rules/heuristics for spam (URL regex, mention counts, message hashing, caps lock detection, duplicate detection).
    - `whitelist.ts`: Checks if a user or role is exempted from spam detection.
    - `windowCache.ts`: In-memory cache tracking recent messages per user per guild to calculate spam score over time.
  - `/enforcement`: Actions taken when a user crosses the spam threshold.
    - `pipeline.ts`: The main enforcement pipeline (`executeEnforcement`).
    - `deleteMessages.ts`: Wipes cached messages and performs server-wide purges.
    - `notify.ts`: Sends DMs to offenders, alerts to the mod channel, and maintains a 10-min heartbeat.
    - `timeout.ts`: Applies Discord timeouts to offending members.
  - `/events`: Discord event listeners (`messageCreate.ts`, `interactionCreate.ts`).
  - `/lib`: Helper libraries (e.g., `supabase.ts` for DB client).
  - `/logs`: File-based audit logging (`auditLog.ts` presumably) and local `.json` logs of enforcement actions.

## 🔄 Core Data Flow
1. **Message Sent**: `messageCreate` event is triggered. Bots, DMs, paused guilds, and whitelisted users/roles are immediately ignored. Specific hardcoded user IDs are also ignored.
2. **Detection Phase (`processMessageDetection`)**:
   - The message is cached in `windowCache.ts`.
   - `signals.ts` evaluates the message (and recent context) to calculate a `scoreDelta`.
   - If the user's total score crosses `guildConfig.spamThreshold`, the bot locks the user in `activeEnforcements`.
3. **Enforcement Phase (`executeEnforcement`)**:
   - **Delete**: Offending messages are immediately wiped from cache and server.
   - **Timeout**: The user is placed in a Discord timeout for `timeoutMinutes`.
   - **Notify**: The user receives a DM, moderators receive an alert in `modAlertChannelId`, and a local audit log is written.
   - **Mocking**: Sends a custom message (`<@user> Chud Gaye Guru !`) in the offending channel.

## 🗄️ Database Schema (Supabase)
Table: `guild_settings`
- `guild_id`: Primary key
- `log_channel_id`: Where mod alerts go.
- `spam_threshold`: Score needed to trigger enforcement (default: 20).
- `timeout_minutes`: Duration of the timeout (default: 60).
- `whitelist`: Array of user/role IDs immune to auto-mod.
- `updated_at`: Timestamp.

## 🚨 Slash Commands (`/guardian`)
- `set-spam-limit`, `set-mute-time`, `set-log-channel`
- `whitelist-add`, `whitelist-remove`
- `mute-user`, `unmute-user`, `timeout-user`, `remove-timeout`
- `purge-user`
- `pause-bot`
- `show-logs`, `status`
*(Permissions are restricted to Administrator natively).*
