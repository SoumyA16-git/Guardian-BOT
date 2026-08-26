import { Client, User, EmbedBuilder, TextChannel, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { getGuildConfig, guildConfigs } from '../config';
import { UserContext } from '../detection/windowCache';

export async function sendDMToUser(user: User, timeoutApplied: boolean, isMultiChannelSpam: boolean = false) {
    try {
        let description = "";

        if (isMultiChannelSpam && timeoutApplied) {
            description = `Bro, really? Clicking on Free Gifts links & Downloading Pirated Games in 2026? 💀 Your account is literally getting cooked and spamming the whole server right now.\n\nWe've timed you out so you can go fix your login and stop falling for obvious bait. Clean up your account before coming back.`;
        } else {
            description = timeoutApplied
                ? `Your account has been temporarily timed out because our bot detected spamming behavior from your account.\n\nIf you believe this is a mistake, please reach out to the server administrators.`
                : `Some of your recent messages were deleted because our bot detected spamming behavior. Please avoid repetitive or rapid messaging.`;
        }

        const embed = new EmbedBuilder()
            .setTitle(timeoutApplied ? '🚨 Account Action Taken' : '⚠️ Warning: Spam Detected')
            .setDescription(description)
            .setColor(0xE74C3C); // Red

        await user.send({ embeds: [embed] });
        console.log(`[Enforcement:Notify] DM sent to ${user.tag}`);
    } catch (e) {
        console.error(`[Enforcement:Notify] Could not send DM to ${user.tag} (DMs might be closed).`);
    }
}

export async function alertModerators(client: Client, guildId: string, user: User, context: UserContext, flags: string[], timeoutApplied: boolean, totalDeletedCount: number) {
    console.log(`[Enforcement:Notify] Starting alertModerators for user ${user.tag} in guild ${guildId}`);
    try {
        const guildConfig = getGuildConfig(guildId);
        if (!guildConfig.modAlertChannelId) {
            console.warn(`[Enforcement:Notify] Skipping moderator alert for guild ${guildId} - No alert channel configured. Use /guardian set-log-channel.`);
            return;
        }

        const modChannel = await client.channels.fetch(guildConfig.modAlertChannelId);
        if (!modChannel || !modChannel.isTextBased()) {
            console.error(`[Enforcement:Notify] Invalid Mod Alert Channel ID (${guildConfig.modAlertChannelId}) configured for guild ${guildId}.`);
            return;
        }

        const affectedChannels = new Set(context.messages.map(m => m.channelId)).size;
        const actionText = timeoutApplied
            ? `Deleted spam & Timed Out user for ${guildConfig.timeoutMinutes} minutes.`
            : `Deleted spam only (Failed to timeout: User is Admin/Higher Role).`;

        // Get evidence (last 3 messages)
        const evidence = context.messages
            .slice(-3)
            .map(m => `\`[#${m.channelId.slice(-4)}]\`: ${m.content.substring(0, 100)}${m.content.length > 100 ? '...' : ''}`)
            .join('\n') || 'No content cached';

        const embed = new EmbedBuilder()
            .setTitle(`🚨 Spam Detected: ${user.tag}`)
            .setColor(0xE74C3C)
            .addFields(
                { name: 'User ID', value: user.id, inline: true },
                { name: 'Score', value: context.score.toString(), inline: true },
                { name: 'Flags Triggered', value: flags.length ? Array.from(new Set(flags)).join(', ') : 'None' },
                { name: 'Total Messages Purged', value: totalDeletedCount.toString(), inline: true },
                { name: 'Channels Affected', value: affectedChannels.toString(), inline: true },
                { name: 'Action Taken', value: actionText },
                { name: 'Spam Evidence (Recent)', value: evidence }
            )
            .setTimestamp();

        const row = new ActionRowBuilder<ButtonBuilder>()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId(`confirm_${user.id}`)
                    .setLabel('Confirm')
                    .setStyle(ButtonStyle.Success)
                    .setEmoji('✅'),
                new ButtonBuilder()
                    .setCustomId(`revoke_${user.id}`)
                    .setLabel('False Positive (Revoke)')
                    .setStyle(ButtonStyle.Danger)
                    .setEmoji('❌')
            );

        await (modChannel as TextChannel).send({ embeds: [embed], components: [row] });
        console.log(`[Enforcement:Notify] Alert sent to moderators in channel ${guildConfig.modAlertChannelId}`);
    } catch (error) {
        console.error(`[Enforcement:Notify] Failed to alert moderators:`, error);
    }
}

export async function logBotActivity(client: Client, guildId: string, title: string, description: string, silent: boolean = false) {
    try {
        const guildConfig = getGuildConfig(guildId);
        if (!guildConfig.modAlertChannelId) return;

        const modChannel = await client.channels.fetch(guildConfig.modAlertChannelId);
        if (!modChannel || !modChannel.isTextBased()) return;

        const embed = new EmbedBuilder()
            .setTitle(`📋 Action Log: ${title}`)
            .setDescription(description)
            .setColor(0x3498DB) // Blue
            .setTimestamp();

        const sendOptions: any = { embeds: [embed] };
        if (silent) {
            sendOptions.flags = [4096]; // MessageFlags.SuppressNotifications is 4096 (1 << 12)
        }

        await (modChannel as TextChannel).send(sendOptions);
    } catch (e) {
        console.error('[Enforcement:Notify] Failed to log bot activity:', e);
    }
}

export function startHeartbeat(client: Client) {
    const sendHeartbeat = async () => {
        console.log('[Enforcement:Notify] Sending heartbeat to all guilds...');
        
        for (const guild of client.guilds.cache.values()) {
            const config = getGuildConfig(guild.id);
            if (config.modAlertChannelId) {
                try {
                    await logBotActivity(client, guild.id, "System Heartbeat", "Bot is active and monitoring channels. 🟢", true);
                } catch (e) {
                    console.error(`[Enforcement:Notify] Failed to send heartbeat for guild ${guild.id}`);
                }
            }
        }
    };

    // Send one immediately on start
    sendHeartbeat();

    // Then run every 10 minutes
    setInterval(sendHeartbeat, 10 * 60 * 1000);
}
