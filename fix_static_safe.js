const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const sourceDir = path.join(__dirname, 'guardian-static-ui');

function processHtmlFiles(dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            processHtmlFiles(fullPath);
        } else if (file.endsWith('.html')) {
            console.log(`Processing: ${fullPath}`);
            let content = fs.readFileSync(fullPath, 'utf8');

            // We use regex to carefully strip scripts and modulepreloads to NOT touch any HTML formatting
            content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
            content = content.replace(/<link[^>]+rel=["']modulepreload["'][^>]*>/gi, '');
            content = content.replace(/<iframe[^>]+id=["']__framer-editorbar["'][^>]*>.*?<\/iframe>/gi, '');
            content = content.replace(/<div[^>]+id=["']__framer-badge-container["'][^>]*>.*?<\/div>/gi, '');

            // Load into cheerio for path and href manipulation without altering white spaces
            const $ = cheerio.load(content, { decodeEntities: false });

            const relativePrefix = dir === sourceDir ? './' : '../';

            // 1. Fix images, media, etc paths
            const tagsToUpdate = [
                { tag: 'img', attr: 'src' },
                { tag: 'link', attr: 'href' },
                { tag: 'source', attr: 'srcset' },
                { tag: 'source', attr: 'src' }
            ];

            tagsToUpdate.forEach(({ tag, attr }) => {
                $(tag).each((i, el) => {
                    const val = $(el).attr(attr);
                    if (val && val.startsWith('./') && dir !== sourceDir) {
                        $(el).attr(attr, val.replace('./', relativePrefix));
                    }
                });
            });

            // 2. Fix navigation links
            $('a').each((i, el) => {
                let href = $(el).attr('href');
                let text = $(el).text().trim().toLowerCase();

                if (!href || href === '#' || href.startsWith('http') || href.startsWith('/')) {
                    const mappings = {
                        'home': '',
                        'pricing': 'pricing/',
                        'features': 'features/',
                        'contact': 'contact/',
                        'patterns': 'patterns/',
                        'about': '404/',
                        'blog': '404/',
                        'changelog': 'changelog/',
                        'companies': 'companies/'
                    };

                    for (const [key, dest] of Object.entries(mappings)) {
                        if (text.includes(key)) {
                            let newHref = relativePrefix + dest + 'index.html';
                            if (dest === '') newHref = relativePrefix + 'index.html';
                            $(el).attr('href', newHref);
                            break;
                        }
                    }
                }
            });

            fs.writeFileSync(fullPath, $.html());
        }
    }
}

processHtmlFiles(sourceDir);
console.log('Static site remediation completed.');
