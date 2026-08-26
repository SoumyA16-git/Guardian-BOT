const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const TARGET_DIR = path.join(__dirname, 'guardian-static-ui');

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
  
  // Load into cheerio to manipulate DOM
  const $ = cheerio.load(content, { decodeEntities: false });

  // Remove the editor bar iframe
  $('#__framer-editorbar').remove();
  
  // Remove the framer badge container
  $('#__framer-badge-container').remove();
  
  // Save the modified content
  fs.writeFileSync(file, $.html(), 'utf-8');
  console.log(`Cleaned: ${path.relative(TARGET_DIR, file)}`);
});

console.log('Successfully removed all Framer tracking iframes and badges!');
