import { Message } from 'discord.js';
import { processMessageDetection } from '../detection/scorer';
import { isWhitelisted } from '../detection/whitelist';
import { isPaused } from '../config';

export async function onMessageCreate(message: Message) {
    // Ignore bots
    if (message.author.bot) return;

    // Ignore specific users
    const ignoredUsers = ['932107907321954324', '1498394642260164789', '609765715628785664'];
    if (ignoredUsers.includes(message.author.id)) return;

    if (!message.guild) return; // Only process inside a server
    const guildId = message.guild.id;

    // Check Whitelist (User ID or Role ID)
    if (isWhitelisted(guildId, message.author.id)) return;
    if (message.member && message.member.roles.cache.some(role => isWhitelisted(guildId, role.id))) return;

    // Check Global Pause for this specific guild
    if (isPaused(guildId)) return;

    // Run the detection pipeline (Phase 2)
    await processMessageDetection(message);
}
