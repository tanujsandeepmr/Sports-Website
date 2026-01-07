const fs = require('fs');
const path = require('path');

const COMPONENT_DIRS = [
  { dir: path.join(__dirname, '../components/Home'), path: '/' },
  { dir: path.join(__dirname, '../components/About_Us'), path: '/about' }
];

const searchIndex = [];

COMPONENT_DIRS.forEach(({ dir, path: routePath }) => {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    if (file.endsWith('.js') || file.endsWith('.jsx')) {
      const filePath = path.join(dir, file);
      const content = fs.readFileSync(filePath, 'utf8');

      // 1. Capture the Section ID for jumping (fallback to 'home')
      const idMatch = content.match(/id=["']([^"']+)["']/);
      const sectionId = idMatch ? idMatch[1] : "home";

      // 2. BRUTE FORCE EXTRACTION
      // This regex captures everything inside single quotes, double quotes, or backticks
      // It includes "Indira Gandhi", "What's New", "Hon'ble Minister", etc.
      const stringRegex = /["'`]([^"'`]{3,})["'`]/g; 
      let match;
      let count = 0;

      while ((match = stringRegex.exec(content)) !== null) {
        const text = match[1].trim();

        // 3. FILTER OUT CODE NOISE
        // We only want text that looks like human language
        const isCode = /^[a-z]+[A-Z]/.test(text) || // camelCase (variable names)
                       text.includes('/') ||        // paths
                       text.includes('px') ||       // styles
                       text.includes('#') ||        // hex codes
                       text.includes('btn') ||      // classes
                       text.length > 100;           // too long (likely SVG data)

        if (!isCode && text.length > 2) {
          searchIndex.push({
            uid: `${routePath}-${file}-${count}`,
            id: sectionId,
            path: routePath,
            title: sectionId.replace(/[_-]/g, ' ').toUpperCase(),
            content: text.toLowerCase(),
            snippet: text
          });
          count++;
        }
      }
    }
  });
});

const outputPath = path.join(__dirname, '../../public/searchIndex.json');



try {
  // Use UID to keep every single string fragment
  const finalIndex = Object.values(searchIndex.reduce((acc, curr) => {
    acc[curr.uid] = curr;
    return acc;
  }, {}));

  fs.writeFileSync(outputPath, JSON.stringify(finalIndex, null, 2));
  console.log(`🎯 BRUTE FORCE COMPLETE: Captured ${finalIndex.length} strings from all files.`);
} catch (err) {
  console.error('❌ BUILD ERROR:', err);
}