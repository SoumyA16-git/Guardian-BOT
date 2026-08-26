const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const TARGET_DIR = path.join(__dirname, 'guardian-static-ui');

// Valid directories that exist in the static UI (so we can link to them)
const validPages = [
  'pricing', 'contact', 'features', 'companies', 'changelog', 
  'button', 'cta', 'example-2', 'footer', 'hero', 'navigation', 
  'patterns', 'testimonial', 'typography', '404'
];

// Read all html files recursively
function getHtmlFiles(dir, filesList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getHtmlFiles(fullPath, filesList);
    } else if (file.endsWith('.html')) {
      filesList.push(fullPath);
    }
  }
  return filesList;
}

const htmlFiles = getHtmlFiles(TARGET_DIR);

htmlFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  
  // Calculate relative depth for asset path correction
  // If file is inside 'pricing/index.html', depth from TARGET_DIR is 2 (pricing, index.html)
  // So it needs 1 level of '../'
  const relativePath = path.relative(TARGET_DIR, file);
  const depth = relativePath.split(path.sep).length - 1;
  const prefix = depth > 0 ? '../'.repeat(depth) : './';

  // Fix asset paths if depth > 0
  if (depth > 0) {
    // Regular expression to replace ./images, ./fonts, etc with ../images
    const assets = ['images', 'fonts', 'media', '3d-assets', 'assets', 'icons'];
    assets.forEach(asset => {
      // replace href="./images/..." and src="./images/..." and url('./images/...')
      const regex1 = new RegExp(`href="\\.\\/${asset}\\/`, 'g');
      content = content.replace(regex1, `href="${prefix}${asset}/`);
      
      const regex2 = new RegExp(`src="\\.\\/${asset}\\/`, 'g');
      content = content.replace(regex2, `src="${prefix}${asset}/`);
      
      const regex3 = new RegExp(`url\\(\\s*['"]?\\.\\/${asset}\\/`, 'g');
      content = content.replace(regex3, `url('${prefix}${asset}/`);
      
      const regex4 = new RegExp(`content="\\.\\/${asset}\\/`, 'g');
      content = content.replace(regex4, `content="${prefix}${asset}/`);
    });
    
    // Also replace href="./" to href="../index.html"
    content = content.replace(/href="\.\/"/g, `href="${prefix}index.html"`);
  } else {
    // For root index.html, just change href="./" to href="./index.html"
    content = content.replace(/href="\.\/"/g, `href="./index.html"`);
  }

  // Load into cheerio to inject proper <a> tags
  const $ = cheerio.load(content, { decodeEntities: false });

  // Find all <p> or <h6> inside RichTextContainer that look like links
  $('[data-framer-component-type="RichTextContainer"]').each((i, el) => {
    const textElements = $(el).find('p, h6');
    textElements.each((j, textEl) => {
      const text = $(textEl).text().trim();
      const parentIsA = $(textEl).parent().is('a');
      
      // If it's not already inside an <a> tag
      if (!parentIsA && text.length > 0 && text.length < 20) {
        // Map common text to paths
        let linkHref = '';
        const lowerText = text.toLowerCase();
        
        if (validPages.includes(lowerText)) {
          linkHref = `${prefix}${lowerText}/index.html`;
        } else if (lowerText === 'home') {
          linkHref = `${prefix}index.html`;
        } else if (['about', 'blog', 'careers', 'manifesto', 'press', 'faq', 'updates', 'integrations', 'examples', 'community', 'guides', 'docs', 'privacy', 'terms', 'security'].includes(lowerText)) {
          // Point placeholders to 404
          linkHref = `${prefix}404/index.html`;
        }
        
        if (linkHref) {
          // Wrap the text node with an <a> tag
          $(textEl).wrap(`<a href="${linkHref}" style="text-decoration:none; color:inherit; display:block;"></a>`);
        }
      }
    });
  });

  // Save the modified content
  fs.writeFileSync(file, $.html(), 'utf-8');
  console.log(`Processed: ${relativePath}`);
});

console.log('Done processing all HTML files!');
