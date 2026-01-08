const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, '../components');

// 1. HARD-CODED PRIORITY MAP
// If the filename matches, use THIS path regardless of folder structure
const FILE_PATH_MAP = {
    'About_Us_Page.js': '/about-us',
    'About_Us.js': '/', // The section on Home
    'Home.js': '/'
};

const getAutoDirs = () => {
    if (!fs.existsSync(BASE_DIR)) return [];
    return fs.readdirSync(BASE_DIR)
        .filter(file => fs.statSync(path.join(BASE_DIR, file)).isDirectory())
        .map(folder => {
            let routePath = `/${folder.toLowerCase().replace(/_/g, '-')}`;
            if (folder.toLowerCase() === 'home') routePath = '/';
            return { dir: path.join(BASE_DIR, folder), folderName: folder, path: routePath };
        });
};

const COMPONENT_DIRS = getAutoDirs();
const searchIndex = [];

COMPONENT_DIRS.forEach(({ dir, folderName, path: defaultPath }) => {
    if (!fs.existsSync(dir)) return;

    // FORCE PAGE ENTRY for About Us
    if (folderName.includes('About_Us')) {
        searchIndex.push({
            uid: `manual-fixed-about-page`,
            id: 'top',
            path: '/about-us',
            type: 'PAGE',
            priority: 100,
            title: 'ABOUT US PAGE',
            content: 'about us dedicated information directorate sports',
            snippet: 'Navigate to the dedicated About Us information page.'
        });
    }

    const files = fs.readdirSync(dir);
    files.forEach(file => {
        if (/header|navbar|footer|sidebar|menu|layout/i.test(file)) return;
        if (!file.endsWith('.js') && !file.endsWith('.jsx')) return;

        const content = fs.readFileSync(path.join(dir, file), 'utf8');
        
        // Use Priority Map first, then fallback to folder default
        const routePath = FILE_PATH_MAP[file] || defaultPath;
        const idMatch = content.match(/id=["']([^"']+)["']/);
        const sectionId = idMatch ? idMatch[1] : 'top';

        const combinedRegex = />([^<>{]{4,})<|["'`]([^"'`]{4,})["'`]/g;
        let match;

        while ((match = combinedRegex.exec(content)) !== null) {
            const text = (match[1] || match[2]).trim();
            const isCode = /className|import|from|\{|\}|=>|px|rgba|background|color|display|padding|align|margin|#|bi-|btn/i.test(text);
            
            if (!isCode && text.length > 4) {
                searchIndex.push({
                    uid: `idx-${file}-${match.index}`,
                    id: sectionId,
                    path: routePath,
                    type: routePath === '/' ? 'HOME SECTION' : 'PAGE CONTENT',
                    priority: routePath === '/about-us' ? 50 : 1,
                    title: sectionId === 'top' ? folderName.toUpperCase().replace(/_/g, ' ') : sectionId.toUpperCase().replace(/[_-]/g, ' '),
                    content: text.toLowerCase(),
                    snippet: text.length > 70 ? text.substring(0, 70) + '...' : text
                });
            }
        }
    });
});

const outputPath = path.join(__dirname, '../../public/searchIndex.json');

try {
    const finalIndex = Object.values(
        searchIndex.reduce((acc, item) => {
            const key = `${item.path}-${item.content.substring(0, 20)}`;
            if (!acc[key] || item.priority > acc[key].priority) acc[key] = item;
            return acc;
        }, {})
    ).sort((a, b) => b.priority - a.priority);

    if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
    fs.writeFileSync(outputPath, JSON.stringify(finalIndex, null, 2));
    console.log(`🚀 New searchIndex.json generated! Search bar and chatbot should work with the updated features`);
} catch (err) { console.error('❌ ERROR:', err); }