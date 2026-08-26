// User's temporary message history during a rolling window
export interface CachedMessage {
    id: string;             // Message ID
    channelId: string;      // Channel where it was sent
    content: string;        // Raw content for evidence
    contentHash: string;    // Fast hash for similarity comparison
    timestamp: number;      // Epoch ms when it was created
    hasUrl: boolean;
    mentionsCount: number;
}

export interface UserContext {
    messages: CachedMessage[];
    score: number;
}

// In-memory cache
const cache = new Map<string, UserContext>();

// Keep the window small, 60 seconds is plenty for spam detection
const TTL_MS = 60000; 

export function addMessageToCache(cacheKey: string, msg: CachedMessage): UserContext {
    let context = cache.get(cacheKey);
    if (!context) {
        context = { messages: [], score: 0 };
        cache.set(cacheKey, context);
    }

    context.messages.push(msg);

    // Prune old messages outside the TTL window
    const now = Date.now();
    context.messages = context.messages.filter(m => (now - m.timestamp) <= TTL_MS);

    return context;
}

export function getUserContext(cacheKey: string): UserContext | undefined {
    return cache.get(cacheKey);
}

export function clearUserActivity(cacheKey: string): void {
    cache.delete(cacheKey);
}

// Optional utility to run periodically if memory is a concern for large servers
export function sweepStaleCache() {
    const now = Date.now();
    for (const [userId, context] of cache.entries()) {
        context.messages = context.messages.filter(m => (now - m.timestamp) <= TTL_MS);
        if (context.messages.length === 0) {
            cache.delete(userId);
        }
    }
}
