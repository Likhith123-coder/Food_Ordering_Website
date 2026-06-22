
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const imagePathsFile = path.join(root, 'frontend', 'src', 'utils', 'imagePaths.js');
const content = fs.readFileSync(imagePathsFile, 'utf8');

// Extract all paths like "/assets/..."
const pathRegex = /"\/assets\/[^"]+"/g;
const matches = content.match(pathRegex) || [];

const uniquePaths = [...new Set(matches.map(p => p.slice(1, -1)))];

console.log(`Checking ${uniquePaths.length} unique paths...\n`);

const missing = [];
uniquePaths.forEach(p => {
    const fullPath = path.join(root, 'frontend', 'public', p);
    if (!fs.existsSync(fullPath)) {
        missing.push(p);
    }
});

if (missing.length > 0) {
    console.log('MISSING FILES:');
    missing.forEach(m => console.log(`- ${m}`));
} else {
    console.log('All files exist!');
}
