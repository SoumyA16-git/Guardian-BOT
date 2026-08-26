const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, 'guardian-static-ui');

// Ensure we don't process report files
const ignoreFiles = ['_export-report.html'];

function processHtmlFiles(dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            processHtmlFiles(fullPath);
        } else if (file.endsWith('.html') && !ignoreFiles.includes(file)) {
            console.log(`Processing: ${fullPath}`);
            let content = fs.readFileSync(fullPath, 'utf8');

            // Strip script tags entirely
            content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

            // Strip modulepreloads
            content = content.replace(/<link[^>]+rel=["']modulepreload["'][^>]*>/gi, '');

            // Strip Framer iframes
            content = content.replace(/<iframe[^>]+id=["']__framer-editorbar["'][^>]*>.*?<\/iframe>/gi, '');

            // Strip Framer badge
            content = content.replace(/<div[^>]+id=["']__framer-badge-container["'][^>]*>.*?<\/div>/gi, '');

            const isRoot = dir === sourceDir;
            const relativePrefix = isRoot ? './' : '../';

            // Fix internal path references if we're in a subfolder
            if (!isRoot) {
                content = content.replace(/href="\.\//g, `href="${relativePrefix}`);
                content = content.replace(/src="\.\//g, `src="${relativePrefix}`);
                content = content.replace(/srcset="\.\//g, `srcset="${relativePrefix}`);
                content = content.replace(/url\("\.\//g, `url("${relativePrefix}`);
            }

            // Fix Framer navigation links (which usually don't have .html)
            // e.g., href="./pricing" -> href="./pricing/index.html"
            // Wait! The paths might be `href="./pricing"` in root, and `href="../pricing"` in subfolders
            // Let's replace href="PREFIX+folder" with href="PREFIX+folder/index.html"
            
            const pages = ['pricing', 'features', 'contact', 'patterns', 'changelog', 'companies', 'about', 'blog'];
            
            for (const page of pages) {
                // Match exact href="./page" or href="../page"
                const regexPrefixStr = isRoot ? '\\.\\/' : '\\.\\.\\/';
                const regex = new RegExp(`href="${regexPrefixStr}${page}"`, 'g');
                content = content.replace(regex, `href="${relativePrefix}${page}/index.html"`);
                
                // Also match with trailing slash
                const regexSlash = new RegExp(`href="${regexPrefixStr}${page}\\/"`, 'g');
                content = content.replace(regexSlash, `href="${relativePrefix}${page}/index.html"`);
            }

            fs.writeFileSync(fullPath, content, 'utf8');
        }
    }
}

console.log("Starting regex-based HTML sanitization...");
processHtmlFiles(sourceDir);
console.log("Done.");
