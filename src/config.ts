import { config as loadEnv } from 'dotenv';
import { supabase } from './lib/supabase';

loadEnv();

export interface GuildConfig {
    modAlertChannelId: string;
    spamThreshold: number;
    timeoutMinutes: number;
    whitelist: string[];
}

export const GlobalConfig = {
    botToken: (process.env.BOT_TOKEN || '').replace(/\s/g, '')
};

// Local cache for performance
export let guildConfigs: Record<string, GuildConfig> = {};

/**
 * Loads all server configurations from Supabase into the local cache.
 */
export async function loadAllConfigs() {
    console.log('[Config] Fetching all guild settings from Supabase...');
    const { data, error } = await supabase
        .from('guild_settings')
        .select('*');

    if (error) {
        console.error('[Config] Error fetching settings from Supabase:', error);
        return;
    }

    if (data) {
        const newConfigs: Record<string, GuildConfig> = {};
        data.forEach((row: any) => {
            newConfigs[row.guild_id] = {
                modAlertChannelId: row.log_channel_id || '',
                spamThreshold: row.spam_threshold || 20,
                timeoutMinutes: row.timeout_minutes || 60,
                whitelist: row.whitelist || []
            };
        });
        guildConfigs = newConfigs;
        console.log(`[Config] Successfully loaded ${data.length} guild configurations.`);
    }
}

export function getGuildConfig(guildId: string): GuildConfig {
    if (guildConfigs[guildId]) {
        return guildConfigs[guildId];
    }
    // Default fallback if not configured yet
    return {
        modAlertChannelId: '',
        spamThreshold: parseInt(process.env.SPAM_THRESHOLD || '20', 10),
        timeoutMinutes: parseInt(process.env.TIMEOUT_MINUTES || '60', 10),
        whitelist: []
    };
}

export async function saveGuildConfig(guildId: string, config: GuildConfig) {
    console.log(`[Config] Attempting to save config for Guild: ${guildId}`);
    // Update local cache
    guildConfigs[guildId] = config;

    // Sync to Supabase
    const { error } = await supabase
        .from('guild_settings')
        .upsert({
            guild_id: guildId,
            log_channel_id: config.modAlertChannelId,
            spam_threshold: config.spamThreshold,
            timeout_minutes: config.timeoutMinutes,
            whitelist: config.whitelist,
            updated_at: new Date().toISOString()
        });

    if (error) {
        console.error(`[Config] ❌ Failed to save settings to Supabase for guild ${guildId}:`, error.message);
        console.error('[Config] Error Details:', JSON.stringify(error, null, 2));
    } else {
        console.log(`[Config] ✅ Successfully synced settings for guild ${guildId} to Supabase.`);
    }
}

export function validateConfig() {
    if (!GlobalConfig.botToken) {
        console.error("Missing BOT_TOKEN in environment variables");
        process.exit(1);
    }
}

export const pauseStates: Record<string, number> = {};

export function setPause(guildId: string, minutes: number) {
    if (minutes <= 0) {
        delete pauseStates[guildId];
    } else {
        pauseStates[guildId] = Date.now() + (minutes * 60 * 1000);
    }
}

export function isPaused(guildId: string): boolean {
    const pauseUntil = pauseStates[guildId];
    if (!pauseUntil) return false;
    if (Date.now() >= pauseUntil) {
        delete pauseStates[guildId];
        return false;
    }
    return true;
}
