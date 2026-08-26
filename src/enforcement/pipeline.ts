import { Client, GuildMember, User } from 'discord.js';
import { UserContext } from '../detection/windowCache';
import { wipeMessages, purgeUserMessagesFromServer } from './deleteMessages';
import { applyTimeout } from './timeout';
import { sendDMToUser, alertModerators } from './notify';
import { writeAuditLog } from '../logs/auditLog';

export async function executeEnforcement(client: Client, guildId: string, member: GuildMember | null, user: User, context: UserContext, flags: string[]) {
    console.log(`[Enforcement] Starting pipeline for user ${user.tag} in guild ${guildId}`);

    // 1. Delete the tracked messages from cache (Fast)
    await wipeMessages(client, context.messages);

    // 2. Timeout if they are a guild member in the server
    let timeoutSuccess = false;
    if (member) {
        timeoutSuccess = await applyTimeout(member, guildId);
    } else {
        console.warn(`[Enforcement] Cannot apply timeout, user ${user.tag} is not a valid GuildMember context.`);
    }

    // 3. Perform server-wide purge disabled. Only spam messages are deleted from cache.
    // We do this AFTER timeout to ensure they can't send more while we purge.
    const totalDeletedCount = context.messages.length;

    // 3. DM User
    const channelsAffected = new Set(context.messages.map(m => m.channelId)).size;
    const isMultiChannelSpam = channelsAffected > 1 || flags.includes('Cross-Channel Flood');
    await sendDMToUser(user, timeoutSuccess, isMultiChannelSpam);

    // 4. Alert Mods
    await alertModerators(client, guildId, user, context, flags, timeoutSuccess, totalDeletedCount);

    // 5. Write to local Audit Log
    writeAuditLog({
        guildId,
        timestamp: new Date().toISOString(),
        userId: user.id,
        username: user.tag,
        action: timeoutSuccess ? 'Timeout & Delete' : 'Delete Messages (Admin/Higher Role)',
        score: context.score,
        flags: flags,
        messagesDeleted: totalDeletedCount,
        channelsAffected: new Set(context.messages.map(m => m.channelId)).size,
        evidence: context.messages.slice(-5).map(m => m.content)
    });

    // 6. Send custom message in the channel where spam was detected
    try {
        const lastChannelId = context.messages[context.messages.length - 1]?.channelId;
        if (lastChannelId) {
            const channel = await client.channels.fetch(lastChannelId);
            if (channel?.isTextBased()) {
                await (channel as any).send(`<@${user.id}> Chud Gaye Guru !`);
            }
        }
    } catch (e) {
        console.error(`[Enforcement] Failed to send custom message:`, e);
    }

    console.log(`[Enforcement] Pipeline completed for ${user.tag}`);
}
