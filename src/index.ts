import { Client, GatewayIntentBits, Partials } from 'discord.js';
import { GlobalConfig, validateConfig, getGuildConfig, guildConfigs, loadAllConfigs } from './config';
import { onMessageCreate } from './events/messageCreate';
import { onInteractionCreate } from './events/interactionCreate';
import { startHeartbeat } from './enforcement/notify';
import express from 'express';

// Initialize a small web server for Shared Hosting keep-alive
const app = express();
const port = process.env.PORT || 3000;

console.log(`[GuardianBot] 💻 Node Version: ${process.version}`);
console.log(`[GuardianBot] 🌍 Environment: ${process.env.NODE_ENV || 'development'}`);

app.get('/', (req, res) => {
    res.send('🛡️ Guardian Bot is Running and Online!');
});

app.listen(port, () => {
    console.log(`[GuardianBot] Keep-alive web server listening on port ${port}`);
});

// Make sure our token and mandatory ENV vars exist
validateConfig();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ],
    partials: [Partials.Message, Partials.Channel, Partials.GuildMember]
});

import fs from 'fs';
import path from 'path';
import { REST, Routes } from 'discord.js';
import { commands } from './commands/definitions';

function cleanOldLogs() {
    const logsDir = path.join(__dirname, '../logs');
    if (!fs.existsSync(logsDir)) return;
    
    const maxAgeMs = 30 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    
    const files = fs.readdirSync(logsDir);
    for (const file of files) {
        if (!file.endsWith('.json')) continue;
        const filePath = path.join(logsDir, file);
        const stats = fs.statSync(filePath);
        if (now - stats.mtimeMs > maxAgeMs) {
            try {
                fs.unlinkSync(filePath);
                console.log(`[GuardianBot] Deleted old log file: ${file}`);
            } catch (e) {
                console.error(`[GuardianBot] Failed to delete old log: ${file}`);
            }
        }
    }
}

client.once('ready', async () => {
    // Load configs from Supabase first
    await loadAllConfigs();
    
    console.log(`[GuardianBot] Logged in as ${client.user?.tag}!`);
    cleanOldLogs();
    
    try {
        const rest = new REST({ version: '10' }).setToken(GlobalConfig.botToken);
        console.log('[GuardianBot] Refreshing application (/) commands globally...');
        await rest.put(
            Routes.applicationCommands(client.user!.id),
            { body: commands }
        );
        console.log('[GuardianBot] Successfully reloaded global (/) commands.');

        // Clear the old guild-specific commands so they don't show up "double double" with the global ones
        for (const guild of client.guilds.cache.values()) {
            try {
                await rest.put(
                    Routes.applicationGuildCommands(client.user!.id, guild.id),
                    { body: [] } // Empty array clears them
                );
                console.log(`[GuardianBot] Cleared duplicate guild commands for ${guild.id}`);
            } catch (err) {
                console.warn(`[GuardianBot] Could not clear guild commands for ${guild.id}`);
            }
        }
    } catch (error) {
        console.error('[GuardianBot] Failed to load commands:', error);
    }
    
    // Alert on reconnect as per PRD AC/Edge Cases across all known guilds
    console.log(`[GuardianBot] Joined to ${client.guilds.cache.size} guilds.`);
    client.guilds.cache.forEach(async (guild) => {
        try {
            const config = getGuildConfig(guild.id);
            if (config && config.modAlertChannelId) {
                const modChannel = await client.channels.fetch(config.modAlertChannelId);
                if (modChannel && modChannel.isTextBased()) {
                    await (modChannel as any).send('🛡️ **Guardian Bot is now Online.**\n*Note: Any spam events that occurred while the bot was offline were not retroactively scanned.*');
                }
            }
        } catch (e) {
            console.warn(`[GuardianBot] Could not send startup alert in guild ${guild.id}. Check MOD_ALERT_CHANNEL_ID.`);
        }
    });


    console.log(`[GuardianBot] Ready to monitor channels.`);
    
    // Start the 10-minute heartbeat
    startHeartbeat(client);
});

// Bind Events
client.on('debug', m => console.log(`[GuardianBot][Debug] ${m}`));
client.on('warn', m => console.warn(`[GuardianBot][Warn] ${m}`));
client.on('error', m => console.error(`[GuardianBot][Error] ${m}`));

client.on('messageCreate', onMessageCreate);
client.on('interactionCreate', onInteractionCreate);

process.on('unhandledRejection', error => {
    console.error('[GuardianBot] Unhandled promise rejection:', error);
});

console.log('[GuardianBot] 🚀 Connecting to Discord Gateway...');
const tokenLen = GlobalConfig.botToken.length;
console.log(`[GuardianBot] 🔑 Token check: length is ${GlobalConfig.botToken.length} chars.`);
console.log(`[GuardianBot] 🔍 Token ends with: ...${GlobalConfig.botToken.slice(-3)}`);
console.log(`[GuardianBot] [Debug] Provided token (masked): ${GlobalConfig.botToken.substring(0, 35)}` + '*'.repeat(GlobalConfig.botToken.length - 35));

const loginTimeout = setTimeout(() => {
    console.error('[GuardianBot] ⚠️ Connection is taking too long (over 30s). This usually means a Network/DNS issue or an invalid Token.');
}, 30000);

client.login(GlobalConfig.botToken)
    .then(() => {
        clearTimeout(loginTimeout);
        console.log('[GuardianBot] 📡 Login promise resolved, waiting for READY event...');
    })
    .catch((err) => {
        clearTimeout(loginTimeout);
        console.error('[GuardianBot] ❌ FATAL LOGIN FAILURE:');
        console.error(err);
        process.exit(1);
    });
