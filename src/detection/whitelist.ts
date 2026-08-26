import { getGuildConfig, saveGuildConfig } from '../config';

// id can be a User ID or Role ID
export function isWhitelisted(guildId: string, id: string): boolean {
    const config = getGuildConfig(guildId);
    return config.whitelist.includes(id);
}

export async function addToWhitelist(guildId: string, id: string): Promise<boolean> {
    const config = getGuildConfig(guildId);
    
    if (config.whitelist.includes(id)) return false;
    
    config.whitelist.push(id);
    await saveGuildConfig(guildId, config);
    return true;
}

export async function removeFromWhitelist(guildId: string, id: string): Promise<boolean> {
    const config = getGuildConfig(guildId);
    
    if (!config.whitelist.includes(id)) return false;
    
    config.whitelist = config.whitelist.filter(uid => uid !== id);
    await saveGuildConfig(guildId, config);
    return true;
}
