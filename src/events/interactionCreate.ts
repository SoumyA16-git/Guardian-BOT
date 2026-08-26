import { Interaction, EmbedBuilder, GuildMember } from 'discord.js';
import { addToWhitelist, removeFromWhitelist } from '../detection/whitelist';
import { logBotActivity } from '../enforcement/notify';
import { getGuildConfig, saveGuildConfig, setPause, pauseStates } from '../config';
import fs from 'fs';
import path from 'path';

export async function onInteractionCreate(interaction: Interaction) {
    if (interaction.isButton()) {
        const [action, targetId] = interaction.customId.split('_');
        
        if (!interaction.memberPermissions?.has('ModerateMembers')) {
            await interaction.reply({ content: '❌ You lack permissions to use this button.', ephemeral: true });
            return;
        }

        if (action === 'confirm') {
            await interaction.reply({ content: `✅ Block confirmed.`, ephemeral: true });
            // Optionally disable the buttons
            await interaction.message.edit({ components: [] });
        } else if (action === 'revoke') {
            try {
                if (interaction.guild) {
                    const member = await interaction.guild.members.fetch(targetId);
                    await member.timeout(null, `False Positive override by ${interaction.user.tag} built-in button`);
                    await interaction.reply({ content: `✅ Timeout revoked for **${member.user.tag}**.`, ephemeral: true });
                    await interaction.message.edit({ components: [] });
                }
            } catch (e) {
                await interaction.reply({ content: `❌ Failed to revoke timeout.`, ephemeral: true });
            }
        }
        return;
    }

    if (!interaction.isChatInputCommand()) return;

    if (!interaction.guildId) {
        await interaction.reply({ content: '❌ This command must be used within a server.', ephemeral: true });
        return;
    }
    const guildId = interaction.guildId;

    if (interaction.commandName === 'guardian') {
        const subCommand = interaction.options.getSubcommand(false);

        if (subCommand === 'set-spam-limit') {
            const guildConfig = getGuildConfig(guildId);
            const newScore = interaction.options.getInteger('score', true);
            guildConfig.spamThreshold = newScore;
            await saveGuildConfig(guildId, guildConfig);
            await logBotActivity(interaction.client, guildId, 'Settings Changed', `**${interaction.user.tag}** updated spam limit to **${newScore}**.`);
            await interaction.reply({ content: `✅ Spam score threshold updated to **${newScore}**.`, ephemeral: true });
        } 
        else if (subCommand === 'set-mute-time') {
            const guildConfig = getGuildConfig(guildId);
            const newMins = interaction.options.getInteger('minutes', true);
            guildConfig.timeoutMinutes = newMins;
            await saveGuildConfig(guildId, guildConfig);
            await logBotActivity(interaction.client, guildId, 'Settings Changed', `**${interaction.user.tag}** updated mute duration to **${newMins} minutes**.`);
            await interaction.reply({ content: `✅ Auto-timeout duration updated to **${newMins} minutes**.`, ephemeral: true });
        } 
        else if (subCommand === 'set-log-channel') {
            const guildConfig = getGuildConfig(guildId);
            const newChan = interaction.options.getChannel('channel', true);
            guildConfig.modAlertChannelId = newChan.id;
            await saveGuildConfig(guildId, guildConfig);
            await logBotActivity(interaction.client, guildId, 'Settings Changed', `**${interaction.user.tag}** updated mod alert channel to <#${newChan.id}>.`);
            await interaction.reply({ content: `✅ Mod Alert Channel updated to <#${newChan.id}>.`, ephemeral: true });
        } 
        else if (subCommand === 'whitelist-add') {
            const targetUser = interaction.options.getUser('target', true);
            const added = await addToWhitelist(guildId, targetUser.id);
            if (added) await logBotActivity(interaction.client, guildId, 'Whitelist Added', `**${interaction.user.tag}** added <@${targetUser.id}> to the whitelist.`);
            await interaction.reply({ content: added ? `✅ Added **${targetUser.tag}** to whitelist.` : `ℹ️ User is already in the whitelist.`, ephemeral: true });
        } 
        else if (subCommand === 'whitelist-remove') {
            const targetUser = interaction.options.getUser('target', true);
            const removed = await removeFromWhitelist(guildId, targetUser.id);
            if (removed) await logBotActivity(interaction.client, guildId, 'Whitelist Removed', `**${interaction.user.tag}** removed <@${targetUser.id}> from the whitelist.`);
            await interaction.reply({ content: removed ? `✅ Removed **${targetUser.tag}** from whitelist.` : `ℹ️ User was not in the whitelist.`, ephemeral: true });
        } 
        else if (subCommand === 'mute-user' || subCommand === 'timeout-user') {
            const targetUser = interaction.options.getUser('target', true);
            const mins = interaction.options.getInteger('minutes', true);
            
            try {
                const member = await interaction.guild!.members.fetch(targetUser.id);
                await member.timeout(mins * 60 * 1000, `Manual timeout by ${interaction.user.tag}`);
                await logBotActivity(interaction.client, guildId, 'Manual Timeout', `**${interaction.user.tag}** manually timed out <@${targetUser.id}> for **${mins}** minutes.`);
                await interaction.reply({ content: `✅ **${targetUser.tag}** timed out / muted for ${mins} minutes.`, ephemeral: true });
            } catch (e: any) {
                console.error(e);
                if (e.code === 50013) {
                    await interaction.reply({ content: `❌ **Missing Permissions!** Discord API rejected it. I cannot mute this user. Make sure my **Guardian Bot role is higher** than theirs in Server Settings, and that they are not a Server Owner or Admin.`, ephemeral: true });
                } else {
                    await interaction.reply({ content: `❌ Failed to access member or apply timeout. Do they exist in the server?`, ephemeral: true });
                }
            }
        }
        else if (subCommand === 'unmute-user' || subCommand === 'remove-timeout') {
            const targetUser = interaction.options.getUser('target', true);
            
            try {
                const member = await interaction.guild!.members.fetch(targetUser.id);
                await member.timeout(null, `Manual timeout remove by ${interaction.user.tag}`);
                await logBotActivity(interaction.client, guildId, 'Timeout Removed', `**${interaction.user.tag}** manually removed timeout from <@${targetUser.id}>.`);
                await interaction.reply({ content: `✅ Timeout/Mute removed from **${targetUser.tag}**. Note: You may want to whitelist them if the bot is auto-muting them.`, ephemeral: true });
            } catch (e: any) {
                console.error(e);
                if (e.code === 50013) {
                    await interaction.reply({ content: `❌ **Missing Permissions!** I cannot unmute this user because their role is higher or equal to my bot's role.`, ephemeral: true });
                } else {
                    await interaction.reply({ content: `❌ Failed to access member or revoke timeout. Do they exist in the server?`, ephemeral: true });
                }
            }
        }
        else if (subCommand === 'purge-user') {
            const targetUser = interaction.options.getUser('target', true);
            await interaction.deferReply({ ephemeral: true });

            try {
                let totalDeleted = 0;
                let scannedChannels = 0;
                
                const channels = interaction.guild!.channels.cache.filter((c: any) => c.isTextBased());
                for (const channel of channels.values()) {
                    if (!channel.isTextBased() || !('bulkDelete' in channel)) continue;
                    scannedChannels++;
                    
                    try {
                        const msgs = await (channel as any).messages.fetch({ limit: 100 });
                        const userMsgs = msgs.filter((m: any) => m.author.id === targetUser.id);
                        if (userMsgs.size > 0) {
                            await (channel as any).bulkDelete(userMsgs, true);
                            totalDeleted += userMsgs.size;
                        }
                    } catch (e) {
                         // silently skip channels bot can't read/delete in
                    }
                }
                
                await logBotActivity(interaction.client, guildId, 'User Purge', `**${interaction.user.tag}** purged ${totalDeleted} recent messages of <@${targetUser.id}> across ${scannedChannels} channels.`);
                await interaction.editReply(`✅ Successfully deleted **${totalDeleted}** recent messages from **${targetUser.tag}** across the server.`);
            } catch (e) {
                console.error('Purge error:', e);
                await interaction.editReply(`❌ An error occurred while trying to purge messages.`);
            }
        }
        else if (subCommand === 'pause-bot') {
            const mins = interaction.options.getInteger('minutes', true);
            setPause(guildId, mins);
            if (mins <= 0) {
                await logBotActivity(interaction.client, guildId, 'Scanner Resumed', `**${interaction.user.tag}** resumed Guardian Bot detection.`);
                await interaction.reply({ content: `▶️ Guardian Bot detection **Resumed**.`, ephemeral: true });
            } else {
                await logBotActivity(interaction.client, guildId, 'Scanner Paused', `**${interaction.user.tag}** paused Guardian Bot detection for **${mins}** minutes.`);
                await interaction.reply({ content: `⏸️ Guardian Bot detection **Paused for ${mins} minutes**. Events will not be scanned.`, ephemeral: true });
            }
        }
        else if (subCommand === 'show-logs') {
            const today = new Date().toISOString().split('T')[0];
            const logPath = path.join(__dirname, '../../logs', `${guildId}_${today}.json`);
            
            if (!fs.existsSync(logPath)) {
                await interaction.reply({ content: `✅ No incidents recorded today for this server.`, ephemeral: true });
                return;
            }

            try {
                const logs = JSON.parse(fs.readFileSync(logPath, 'utf8'));
                if (logs.length === 0) {
                    await interaction.reply({ content: `✅ No incidents recorded today for this server.`, ephemeral: true });
                    return;
                }

                const recent = logs.slice(-5).reverse();
                
                const embed = new EmbedBuilder()
                    .setTitle(`🛡️ Recent Incidents (${today})`)
                    .setColor(0x3498DB);

                recent.forEach((log: any, index: number) => {
                    embed.addFields({
                        name: `Incident #${logs.length - index}`,
                        value: `**User:** ${log.username}\n**Score:** ${log.score}\n**Action:** ${log.action}\n**Time:** ${new Date(log.timestamp).toLocaleTimeString()}`,
                        inline: false
                    });
                });

                await interaction.reply({ embeds: [embed], ephemeral: true });
            } catch (e) {
                console.error(e);
                await interaction.reply({ content: `❌ Error reading log file.`, ephemeral: true });
            }
        }
        else if (subCommand === 'status') {
            const guildConfig = getGuildConfig(guildId);
            const pauseUntil = pauseStates[guildId];
            const paused = pauseUntil && Date.now() < pauseUntil 
                ? `⏸️ PAUSED until ${new Date(pauseUntil).toLocaleTimeString()}`
                : `🟢 ACTIVE`;
            await interaction.reply({ 
                content: `**Guardian Bot Status**\nState: **${paused}**\nThreshold: **${guildConfig.spamThreshold}**\nTimeout: **${guildConfig.timeoutMinutes}m**\nPing: **${interaction.client.ws.ping}ms**`, 
                ephemeral: true 
            });
        }
    }
}
