import { Message } from 'discord.js';
import { addMessageToCache, CachedMessage, getUserContext, clearUserActivity } from './windowCache';
import { evaluateSignals, hashContent } from './signals';
import { getGuildConfig } from '../config';
import { executeEnforcement } from '../enforcement/pipeline';

const URL_REGEX = /(https?:\/\/[^\s]+)/g;

// Track users currently being handled by enforcement to catch messages sent during processing
const activeEnforcements = new Set<string>();

export async function processMessageDetection(message: Message) {
    if (!message.guild) return; // Only process guild messages

    const userId = message.author.id;
    const guildId = message.guild.id;
    const cacheKey = `${userId}_${guildId}`;

    // If we are already enforcing this user (e.g. in the middle of a timeout/delete pipeline), 
    // immediately delete any new messages they slip in.
    if (activeEnforcements.has(cacheKey)) {
        if (message.deletable) {
            await message.delete().catch(() => {});
        }
        return;
    }

    const content = message.content;
    const cachedMsg: CachedMessage = {
        id: message.id,
        channelId: message.channel.id,
        content: content,
        contentHash: hashContent(content),
        timestamp: Date.now(),
        hasUrl: URL_REGEX.test(content),
        mentionsCount: message.mentions.users.size + message.mentions.roles.size + (message.mentions.everyone ? 1 : 0)
    };

    const context = addMessageToCache(cacheKey, cachedMsg);
    
    // Calculate account age in MS
    const accountAgeMs = Date.now() - message.author.createdTimestamp;

    const { scoreDelta, flags } = evaluateSignals(cachedMsg, context, accountAgeMs);

    if (scoreDelta > 0) {
        context.score += scoreDelta;
        console.log(`[Detection] User ${message.author.tag} score increased by ${scoreDelta} to ${context.score}. Flags: ${flags.join(', ')}`);
        
        const guildConfig = getGuildConfig(guildId);

        if (context.score >= guildConfig.spamThreshold) {
            activeEnforcements.add(cacheKey);
            console.log(`[Detection] ALARM! User ${message.author.tag} crossed threshold! Triggering enforcement...`);
            
            try {
                // Execute the enforcement pipeline
                await executeEnforcement(message.client, guildId, message.member, message.author, context, flags);
            } finally {
                // Once enforced, reset memory and release lock
                activeEnforcements.delete(cacheKey);
                clearUserActivity(cacheKey);
            }
        }
    }
}
