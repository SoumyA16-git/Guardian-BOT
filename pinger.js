/**
 * Cloudflare Worker: Guardian Bot Keep-Alive Pinger
 * (Randomized Logic)
 * 
 * SETUP: Set Cron Trigger to "* * * * *" (Every 1 minute)
 */

addEventListener("scheduled", (event) => {
  event.waitUntil(handleScheduled(event));
});

async function handleScheduled(event) {
  const url = "https://guardian-bot-discord-a32l.onrender.com/";

  // 10% chance to run every minute (Avg: every 10 mins)
  // This makes the ping timing random
  if (Math.random() < 0.1) {
    try {
      const response = await fetch(url);
      console.log(`Random Ping successful: ${response.status}`);
    } catch (e) {
      console.error(`Ping failed: ${e.message}`);
    }
  }
}

// For manual testing in browser
addEventListener("fetch", (event) => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const url = "https://guardian-bot-discord-a32l.onrender.com/";
  const response = await fetch(url);
  return new Response(`Guardian Bot Ping Status: ${response.status}`, {
    headers: { "content-type": "text/plain" }
  });
}
