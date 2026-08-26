const fs = require('fs');
const HTMLtoJSX = require('htmltojsx');

const srcHtml = fs.readFileSync('../guardian-static-ui/index.html', 'utf8');

const bodyRegex = /<body[^>]*>([\s\S]*?)<\/body>/i;
const bodyMatch = bodyRegex.exec(srcHtml);
let bodyContent = bodyMatch ? bodyMatch[1] : '';

// Remove script tags
bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

// Pre-process styles to hide them from htmltojsx
const styleMap = new Map();
let styleCounter = 0;

bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
    const placeholder = `__STYLE_${styleCounter}__`;
    styleMap.set(placeholder, p1);
    styleCounter++;
    return `data-rawstyle="${placeholder}"`;
});

// Use htmltojsx
console.log('Converting HTML to JSX...');
const converter = new HTMLtoJSX({ createClass: false });
let jsx = converter.convert(bodyContent);

// Post-process to restore styles as React objects
jsx = jsx.replace(/data-rawstyle="(__STYLE_\d+__)"/g, (match, placeholder) => {
    const originalStyle = styleMap.get(placeholder);
    
    // We must parse originalStyle string into a valid JS object string.
    // originalStyle is like: --border-bottom-width: 1px; color: red; background-image: url(&quot;...&quot;);
    
    // Simple parser that respects parentheses and quotes
    const rules = [];
    let currentRule = '';
    let inParen = 0;
    let inQuote = false;
    let quoteChar = '';
    
    // We should unescape &quot; to " for easier parsing
    const decodedStyle = originalStyle.replace(/&quot;/g, "'");

    for (let i = 0; i < decodedStyle.length; i++) {
        const char = decodedStyle[i];
        if (char === '"' || char === "'") {
            if (!inQuote) {
                inQuote = true;
                quoteChar = char;
            } else if (char === quoteChar) {
                inQuote = false;
            }
        } else if (char === '(' && !inQuote) {
            inParen++;
        } else if (char === ')' && !inQuote) {
            inParen--;
        } else if (char === ';' && !inQuote && inParen === 0) {
            rules.push(currentRule);
            currentRule = '';
            continue;
        }
        currentRule += char;
    }
    if (currentRule.trim()) {
        rules.push(currentRule);
    }
    
    const styleObj = {};
    rules.forEach(rule => {
        const colonIdx = rule.indexOf(':');
        if (colonIdx === -1) return;
        
        let key = rule.substring(0, colonIdx).trim();
        let val = rule.substring(colonIdx + 1).trim();
        
        if (!key) return;

        // Convert kebab-case to camelCase UNLESS it starts with --
        if (!key.startsWith('--')) {
            key = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        } else {
             key = `'${key}'`; 
        }
        
        // val needs to be a valid JS string.
        // Replace single quotes with double quotes internally, or just wrap in backticks.
        // Escape backticks in val
        val = val.replace(/`/g, '\\`');
        styleObj[key] = `\`${val}\``;
    });
    
    const objStr = Object.entries(styleObj).map(([k, v]) => `${k}: ${v}`).join(', ');
    return `style={{ ${objStr} }}`;
});


const appJsx = `import './index.css';

function App() {
  return (
    <>
      ${jsx}
    </>
  );
}

export default App;
`;

fs.writeFileSync('src/App.jsx', appJsx);
console.log('App.jsx generated successfully!');
