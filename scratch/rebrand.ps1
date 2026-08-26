$rootPath = "c:\Users\babu\Documents\Guardian BOT\guradiangg-framer-website-2026-04-26T1210"
$files = Get-ChildItem -Path $rootPath -Include *.html, *.js, *.mjs, *.json -Recurse

$replacements = @{
    "AI Startup Website Kit" = "Guardian Bot - Discord Protection";
    "Free AI Startup Website Kit" = "Guardian Bot - Discord Protection";
    "Boost your rankings with AI." = "Shield Your Community from Spam.";
    "Elevate your site’s visibility effortlessly with AI, where smart technology meets user-friendly SEO tools." = "Protect your Discord server from compromised account bursts with automated detection and real-time enforcement.";
    "Latest integration just arrived" = "Real-time protection active";
    "Start for free" = "Add to Discord";
    "Try for free" = "Invite Now";
    "Join waitlist" = "Get Started";
    "Harness the power of AI, making search engine optimization intuitive and effective for all skill levels." = "Leverage multi-signal scoring to detect and restrict hacked accounts before they damage your server.";
    "SEO goal setting" = "Intelligent Spam Scoring";
    "Visual reports" = "Instant Incident Alerts";
    "One-click optimization" = "Automated Enforcement";
    "Smart Keyword Generator" = "Rolling Time-Window Monitoring";
    "AI-driven SEO for everyone." = "Automated Security for Discord.";
    "Trusted by the world’s most innovative teams" = "Defending the most active communities";
    "Digital Marketing Director @ Quantum" = "Server Owner @ TechSafe Discord";
    "Talia Taylor" = "Alex Rivera";
    "Choosing the right plan to meet your SEO needs" = "Simple, effective protection for servers of all sizes.";
    "Choose the right plan to meet your SEO needs" = "Simple, effective protection for servers of all sizes.";
    "Everything you need to boost your site’s visibility." = "Everything you need to secure your community.";
    "Smart SEO tools" = "Intelligent Security Tools";
    "User-friendly SEO tools" = "User-friendly Security Tools";
    "Search engine optimization" = "Discord Server Protection";
    "SEO needs" = "Security needs";
    "Effortlessly build a fully functional, responsive, no-code website for AI-driven products in minutes using free Framer and Figma components." = "Guardian Bot is a next-generation security solution for Discord servers, providing real-time defense against bot raids and compromised account attacks.";
    "AI Startup" = "Guardian Bot";
    "AI-driven" = "Security-driven";
}

foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    $originalContent = $content
    foreach ($search in $replacements.Keys) {
        $replace = $replacements[$search]
        $content = $content.Replace($search, $replace)
    }
    if ($content -ne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Updated: $($file.FullName)"
    }
}
