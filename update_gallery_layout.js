const fs = require('fs');

// 1. Append CSS to style.css
const cssToAppend = `

/* Floating Side Gallery */
.floating-side-gallery {
    position: fixed;
    left: calc(var(--sidebar-width) + 20px);
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 15px;
    z-index: 50;
}

.floating-side-gallery .gallery-card {
    width: 50px;
    height: 50px;
    padding: 0;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.floating-side-gallery .gallery-card:hover {
    transform: scale(1.1);
    border-color: var(--neon-cyan);
    box-shadow: 0 0 15px rgba(3, 153, 178, 0.4);
}

.floating-side-gallery .cyber-gallery-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(3, 153, 178, 0.05);
    position: relative;
}

.floating-side-gallery .pic-icon {
    width: 20px;
    height: 20px;
    color: var(--neon-cyan);
    z-index: 2;
}
`;

let styleCss = fs.readFileSync('style.css', 'utf8');
if (!styleCss.includes('.floating-side-gallery')) {
    fs.writeFileSync('style.css', styleCss + cssToAppend, 'utf8');
    console.log('Appended .floating-side-gallery to style.css');
}

// 2. Replace gallery-grid with floating-side-gallery in all project pages
const projects = [
    'project2_1.html', 'project2_2.html', 'project2_3.html',
    'project3_1.html', 'project3_2.html', 'project3_3.html',
    'project3_4.html', 'project3_5.html', 'project3_6.html',
    'project3_7.html', 'project3_8.html', 'project3_9.html'
];

const floatingGalleryHTML = `
    <!-- Floating Side Gallery -->
    <div class="floating-side-gallery">
        <div class="gallery-card glass-card">
            <div class="gallery-image-wrapper">
                <div class="cyber-gallery-placeholder">
                    <i data-lucide="image" class="pic-icon"></i>
                    <div class="pic-glow"></div>
                </div>
            </div>
        </div>
        <div class="gallery-card glass-card">
            <div class="gallery-image-wrapper">
                <div class="cyber-gallery-placeholder">
                    <i data-lucide="image" class="pic-icon"></i>
                    <div class="pic-glow"></div>
                </div>
            </div>
        </div>
        <div class="gallery-card glass-card">
            <div class="gallery-image-wrapper">
                <div class="cyber-gallery-placeholder">
                    <i data-lucide="image" class="pic-icon"></i>
                    <div class="pic-glow"></div>
                </div>
            </div>
        </div>
    </div>
`;

for (let p of projects) {
    if (!fs.existsSync(p)) continue;
    let content = fs.readFileSync(p, 'utf8');
    
    // Regex to match the previously injected gallery-grid
    const oldGalleryRegex = /<div class="gallery-grid" style="margin-top: 30px; margin-bottom: 30px;">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/g;
    
    // Also remove any remaining gallery-grid if it was slightly different
    const oldGalleryAltRegex = /<div class="gallery-grid"[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/g;

    let modified = false;

    if (content.match(oldGalleryAltRegex)) {
        content = content.replace(oldGalleryAltRegex, '');
        modified = true;
    }

    if (!content.includes('<div class="floating-side-gallery">')) {
        // Insert floating gallery right after <div class="cyber-glow-bg">...</div>
        // or just after <body>
        content = content.replace(/(<div class="cyber-glow-bg">[\s\S]*?<\/div>)/, '$1' + floatingGalleryHTML);
        modified = true;
    }

    if (modified) {
        fs.writeFileSync(p, content, 'utf8');
        console.log('Updated gallery in ' + p);
    }
}
