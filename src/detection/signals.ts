import { CachedMessage, UserContext } from './windowCache';

export const SCORE_WEIGHTS = {
    RATE_SPAM: 10,
    CROSS_CHANNEL_FLOOD: 25,
    IDENTICAL_CONTENT: 15,
    SUSPICIOUS_URL: 15,
    MENTION_SPAM: 10,
    KEYWORDS: 8,
    NEW_ACCOUNT_RISK: 5
};

// Simple naive hash for repetition checks
export function hashContent(content: string): string {
    return content.trim().toLowerCase(); // Normalize for identical matching
}

export interface SignalResult {
    scoreDelta: number;
    flags: string[];
}

// Banned URLs (mock generic bad links, can be updated later)
const BAD_URLS = [
    /free-nitro.*\.ru/i,
    /steam-promo.*\.com/i,
    /gift-discord.*\.com/i
];

// Banned Keywords (mock)
const BANNED_KEYWORDS = [
    /click here for free/,
    /hack your/
];

export function evaluateSignals(msg: CachedMessage, context: UserContext, accountAgeMs: number): SignalResult {
    let score = 0;
    const flags: string[] = [];
    const now = msg.timestamp;

    // 1. Suspension keywords Check
    const isKeyword = BANNED_KEYWORDS.some(regex => regex.test(msg.contentHash));
    if (isKeyword) {
        score += SCORE_WEIGHTS.KEYWORDS;
        flags.push('Keyword Flag');
    }

    // 2. Bad URL check
    if (msg.hasUrl) {
        const hasBadUrl = BAD_URLS.some(regex => regex.test(msg.contentHash));
        if (hasBadUrl) {
            score += SCORE_WEIGHTS.SUSPICIOUS_URL;
            flags.push('Suspicious URL');
        }
    }

    // 3. Mentions Spam
    if (msg.mentionsCount >= 5) {
        score += SCORE_WEIGHTS.MENTION_SPAM;
        flags.push('Mass Mentions');
    }

    // 4. Rate check (e.g. 5 msgs in 10s)
    const messagesIn10s = context.messages.filter(m => (now - m.timestamp) <= 10000);
    if (messagesIn10s.length >= 5) {
        // We only add this score once to prevent exponential scaling if 6th message arrives immediately
        // Just checking context size, if it exactly crossed threshold, apply penalty.
        score += SCORE_WEIGHTS.RATE_SPAM;
        flags.push('High Message Rate');
    }

    // 5. Cross-Channel Flood (Same message in 3+ channels in 15s)
    const recent15s = context.messages.filter(m => (now - m.timestamp) <= 15000);
    const identical15s = recent15s.filter(m => m.contentHash === msg.contentHash);
    const uniqueChannels = new Set(identical15s.map(m => m.channelId));
    
    if (uniqueChannels.size >= 3) {
        score += SCORE_WEIGHTS.CROSS_CHANNEL_FLOOD;
        flags.push('Cross-Channel Flood');
    }

    // 6. Identical Content (3+ times anywhere in rolling window)
    if (identical15s.length >= 3 && uniqueChannels.size < 3) {
        score += SCORE_WEIGHTS.IDENTICAL_CONTENT;
        flags.push('Identical Spam');
    }

    // 7. New Account Flag (Age < 7 days & Rate > 2 msg/s)
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
    if (accountAgeMs < SEVEN_DAYS_MS && messagesIn10s.length >= 3) {
        score += SCORE_WEIGHTS.NEW_ACCOUNT_RISK;
        flags.push('New Account Rapid Spammer');
    }

    return { scoreDelta: score, flags };
}
