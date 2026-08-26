import { GuildMember } from 'discord.js';
import { getGuildConfig } from '../config';

export async function applyTimeout(member: GuildMember, guildId: string): Promise<boolean> {
    try {
        const guildConfig = getGuildConfig(guildId);
        const timeoutMs = guildConfig.timeoutMinutes * 60 * 1000;
        let finalDuration = timeoutMs;
        
        // Edge Case: Cascading timeouts. Extend if already timed out.
        if (member.communicationDisabledUntilTimestamp && member.communicationDisabledUntilTimestamp > Date.now()) {
            const remainingOriginal = member.communicationDisabledUntilTimestamp - Date.now();
            finalDuration = remainingOriginal + timeoutMs;
        }

        await member.timeout(finalDuration, 'Auto-timeout: Spam detected by Guardian Bot.');
        console.log(`[Enforcement:Timeout] Timed out ${member.user.tag} for a total duration of ${finalDuration / 60000} minutes.`);
        return true;
    } catch (error) {
        console.error(`[Enforcement:Timeout] Failed to timeout ${member.user.tag}:`, error);
        return false;
    }
}
