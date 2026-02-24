const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, '../components');

// 1. ADD NEW MAPPINGS HERE
// This ensures that even if the file is named "Awards_Page.js", 
// the search result points to "/awards"
const FILE_PATH_MAP = {
    'Homepage.js': '/',
    'About_Us_Page.js': '/about-us',
    'Tender.js': '/tender',
    'Circular.js': '/circulars',
    'NCC_Page.js': '/ncc-puducherry',
    'EventsPage.js': '/events',
    'SDAP_Page.js': '/sdap',
    'Awards_Page.js': '/awards',
    'PuducherryInfra.js': '/puducherry',
    'PuducherryInfra1.js': '/infrastructure/puducherry/:stadiumId',
    'KaraikalInfra.js': '/karaikal',
    'Karaikal_Stadium_pg.js': '/infrastructure/karaikal-stadium',
    'MaheInfra.js': '/infrastructure/mahe',
    'Mahe_Stadium.js': '/infrastructure/mahe/:stadiumId',
    'AccessibilityStatement.js': '/accessibility-statement',
    'CopyrightPolicy.js': '/copyright',
    'FAQ.js': '/faq',
    'HyperlinkPolicy.js': '/hyperlink-policy',
    'PrivacyPolicy.js': '/privacy-policy',
    'TermsOfUse.js': '/terms',
    'Disclaimer.js': '/disclaimer',
    'Gallery.js': '/gallery',
};

const getAutoDirs = () => {
    if (!fs.existsSync(BASE_DIR)) return [];
    return fs.readdirSync(BASE_DIR)
        .filter(file => fs.statSync(path.join(BASE_DIR, file)).isDirectory())
        .map(folder => {
            let routePath = `/${folder.toLowerCase().replace(/_/g, '-')}`;
            
            // 2. REFINED FOLDER LOGIC
            // Matches your folder naming style to your App.js route style
            if (folder.toLowerCase() === 'home') routePath = '/';
            if (folder === 'Awards_Page') routePath = '/awards';
            if (folder === 'About_Us') routePath = '/about-us';
            
            return { dir: path.join(BASE_DIR, folder), folderName: folder, path: routePath };
        });
};

const COMPONENT_DIRS = getAutoDirs();
const searchIndex = [];

COMPONENT_DIRS.forEach(({ dir, folderName, path: defaultPath }) => {
    if (!fs.existsSync(dir)) return;

    // Manual override for high-priority pages
    if (folderName.includes('About_Us') || folderName.includes('Awards')) {
        const isAwards = folderName.includes('Awards');
        searchIndex.push({
            uid: `manual-${isAwards ? 'awards' : 'about'}`,
            id: 'top',
            path: isAwards ? '/awards' : '/about-us',
            type: 'PAGE',
            priority: 100,
            title: isAwards ? 'AWARDS & ACHIEVEMENTS' : 'ABOUT US PAGE',
            content: isAwards ? 'awards achievements medals khelo india beach games victory' : 'about us dedicated information directorate sports',
            snippet: isAwards ? 'View the latest achievements and awards of the directorate.' : 'Navigate to the dedicated About Us information page.'
        });
    }

    const files = fs.readdirSync(dir);
    files.forEach(file => {
        if (/header|navbar|footer|sidebar|menu|layout/i.test(file)) return;
        if (!file.endsWith('.js') && !file.endsWith('.jsx')) return;

        const content = fs.readFileSync(path.join(dir, file), 'utf8');
        
        // Priority: FILE_PATH_MAP > defaultPath (folder name)
        const routePath = FILE_PATH_MAP[file] || defaultPath;
        const idMatch = content.match(/id=["']([^"']+)["']/);
        const sectionId = idMatch ? idMatch[1] : 'top';

        // Improved regex to capture more meaningful text
        const combinedRegex = />([^<>{]{4,})<|["'`]([^"'`]{4,})["'`]/g;
        let match;

        while ((match = combinedRegex.exec(content)) !== null) {
            const text = (match[1] || match[2]).trim();
            // Filter out common code keywords that pollute search
            const isCode = /className|import|from|\{|\}|=>|px|rgba|background|color|display|padding|align|margin|#|bi-|btn|props|const|onClick/i.test(text);
            
            if (!isCode && text.length > 4) {
                searchIndex.push({
                    uid: `idx-${file}-${match.index}`,
                    id: sectionId,
                    path: routePath,
                    type: routePath === '/' ? 'HOME SECTION' : 'PAGE CONTENT',
                    priority: routePath === '/awards' ? 80 : (routePath === '/about-us' ? 50 : 1),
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
    // 3. CLEANING DUPLICATES
    const finalIndex = Object.values(
        searchIndex.reduce((acc, item) => {
            const key = `${item.path}-${item.content.substring(0, 30)}`;
            if (!acc[key] || item.priority > acc[key].priority) acc[key] = item;
            return acc;
        }, {})
    ).sort((a, b) => b.priority - a.priority);

    if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
    fs.writeFileSync(outputPath, JSON.stringify(finalIndex, null, 2));
    console.log(`🚀 Success: Generated index with ${finalIndex.length} items!`);
} catch (err) { console.error('❌ ERROR:', err); }