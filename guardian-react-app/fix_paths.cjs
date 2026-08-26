const fs = require('fs');

// Fix paths in App.jsx
let appJsx = fs.readFileSync('src/App.jsx', 'utf8');
appJsx = appJsx.replace(/\"\.\/images\//g, '"/images/');
appJsx = appJsx.replace(/\"\.\/fonts\//g, '"/fonts/');
appJsx = appJsx.replace(/\"\.\/js\//g, '"/js/');
appJsx = appJsx.replace(/\"\.\/media\//g, '"/media/');
appJsx = appJsx.replace(/\"\.\/3d-assets\//g, '"/3d-assets/');
fs.writeFileSync('src/App.jsx', appJsx);

// Fix paths in index.css
let indexCss = fs.readFileSync('src/index.css', 'utf8');
indexCss = indexCss.replace(/url\('\.\/fonts\//g, 'url(\'/fonts/');
indexCss = indexCss.replace(/url\("\.\/fonts\//g, 'url("/fonts/');
indexCss = indexCss.replace(/url\(\.\/fonts\//g, 'url(/fonts/');
fs.writeFileSync('src/index.css', indexCss);

console.log('Fixed asset paths!');
