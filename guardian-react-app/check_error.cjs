const fs = require('fs');

const appJsx = fs.readFileSync('src/App.jsx', 'utf8');
const errorIndex = 1121;
console.log('Error around index 1121:');
console.log(appJsx.substring(Math.max(0, errorIndex - 50), errorIndex + 50));
