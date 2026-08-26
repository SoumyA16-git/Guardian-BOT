const fs = require('fs');
const path = require('path');

const srcHtml = fs.readFileSync('../guardian-static-ui/index.html', 'utf8');

// 1. Extract styles
const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/g;
let styles = '';
let match;
while ((match = styleRegex.exec(srcHtml)) !== null) {
    styles += match[1] + '\n';
}
fs.writeFileSync('src/index.css', styles);
console.log('Extracted CSS to src/index.css');

// 2. Extract Body
const bodyRegex = /<body[^>]*>([\s\S]*?)<\/body>/i;
const bodyMatch = bodyRegex.exec(srcHtml);
let bodyContent = bodyMatch ? bodyMatch[1] : '';

// Remove script tags from body
bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

// Fix class -> className
bodyContent = bodyContent.replace(/class=/g, 'className=');

// Fix for -> htmlFor
bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');

// Fix SVG attributes that are kebab-case (some React versions handle it, but better safe)
bodyContent = bodyContent.replace(/stroke-width=/g, 'strokeWidth=');
bodyContent = bodyContent.replace(/stroke-linecap=/g, 'strokeLinecap=');
bodyContent = bodyContent.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
bodyContent = bodyContent.replace(/fill-rule=/g, 'fillRule=');
bodyContent = bodyContent.replace(/clip-rule=/g, 'clipRule=');
bodyContent = bodyContent.replace(/stop-color=/g, 'stopColor=');

// Fix inline styles
bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
    const rules = p1.split(';').filter(rule => rule.trim() !== '');
    const styleObj = {};
    rules.forEach(rule => {
        const [key, ...valueArr] = rule.split(':');
        let val = valueArr.join(':').trim();
        let formattedKey = key.trim();
        // Convert kebab-case to camelCase UNLESS it starts with --
        if (!formattedKey.startsWith('--')) {
            formattedKey = formattedKey.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        } else {
             formattedKey = `'${formattedKey}'`; // Custom property needs quotes
        }
        
        // Escape quotes in val
        val = val.replace(/"/g, "'");
        styleObj[formattedKey] = val;
    });
    
    const objStr = Object.entries(styleObj).map(([k, v]) => {
        // if k has quotes (custom var), keep it. Else unquoted key.
        return `${k}: "${v}"`;
    }).join(', ');
    
    return `style={{ ${objStr} }}`;
});

// Self-closing tags fix: add / before >
const voidTags = ['img', 'br', 'hr', 'input', 'meta', 'link', 'path', 'source'];
voidTags.forEach(tag => {
    const regex = new RegExp(`(<${tag}\\b[^>]*)(?<!\/)>`, 'gi');
    bodyContent = bodyContent.replace(regex, '$1 />');
});

// Fix any comments
bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

// Let's write the whole body to App.jsx for now to see if it parses
const appJsx = `import './index.css';

function App() {
  return (
    <>
      ${bodyContent}
    </>
  );
}

export default App;
`;

fs.writeFileSync('src/App.jsx', appJsx);
console.log('App.jsx generated!');

