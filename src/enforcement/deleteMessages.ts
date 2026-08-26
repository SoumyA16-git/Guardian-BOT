import { CachedMessage } from '../detection/windowCache';
import { Client, TextChannel } from 'discord.js';

export async function wipeMessages(client: Client, messages: CachedMessage[]) {
    // Group messages by channel ID
    const messagesByChannel = new Map<string, string[]>();
    for (const msg of messages) {
        if (!messagesByChannel.has(msg.channelId)) {
            messagesByChannel.set(msg.channelId, []);
        }
        messagesByChannel.get(msg.channelId)!.push(msg.id);
    }

    // Attempt bulk deletion in each channel
    for (const [channelId, messageIds] of messagesByChannel.entries()) {
        try {
            const channel = await client.channels.fetch(channelId);
            if (channel && channel.isTextBased() && 'bulkDelete' in channel) {
                try {
                    await (channel as TextChannel).bulkDelete(messageIds, true);
                    console.log(`[Enforcement:Delete] BulkDeleted ${messageIds.length} messages in channel ${channelId}`);
                } catch (e) {
                    // Fallback to single deletions if bulkDelete fails or hits limits
                    console.warn(`[Enforcement:Delete] BulkDelete failed, falling back to manual deletion for ${channelId}`);
                    for (const id of messageIds) {
                        try {
                            const m = await (channel as TextChannel).messages.fetch(id);
                            if (m && m.deletable) await m.delete();
                        } catch (singleErr) {
                            // Message already deleted or missing perms
                        }
                    }
                }
            }
        } catch (error) {
            console.error(`[Enforcement:Delete] Failed to access channel ${channelId}:`, error);
        }
    }
}

/**
 * Sweeps all text channels in a guild to delete all recent messages from a specific user.
 * This ensures any messages missed by the cache (or sent during processing) are wiped.
 */
export async function purgeUserMessagesFromServer(client: Client, guildId: string, userId: string) {
    try {
        const guild = await client.guilds.fetch(guildId);
        // Ensure channels are fetched/cached
        await guild.channels.fetch();
        const channels = guild.channels.cache.filter(c => c.isTextBased());
        
        let totalDeleted = 0;
        console.log(`[Enforcement:Purge] Starting automated server-wide purge for user ${userId}...`);

        for (const channel of channels.values()) {
            // Skip non-text channels or channels we know we shouldn't touch
            if (!channel.isTextBased() || !('bulkDelete' in channel)) continue;
            
            try {
                // Fetch the last 100 messages in the channel (Discord max) to look for the spammer
                const msgs = await (channel as any).messages.fetch({ limit: 100 });
                const userMsgs = msgs.filter((m: any) => m.author.id === userId);
                
                if (userMsgs.size > 0) {
                    await (channel as any).bulkDelete(userMsgs, true);
                    totalDeleted += userMsgs.size;
                }
            } catch (e) {
                // Skip channels where bot lacks permissions to fetch/delete
            }
        }
        console.log(`[Enforcement:Purge] Automated purge finished. Total messages removed: ${totalDeleted}`);
        return totalDeleted;
    } catch (err) {
        console.error(`[Enforcement:Purge] Error during automated purge:`, err);
        return 0;
    }
}
