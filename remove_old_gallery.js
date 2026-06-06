const fs = require('fs');

const projects = [
    'project2_1.html', 'project2_2.html', 'project2_3.html',
    'project3_1.html', 'project3_2.html', 'project3_3.html',
    'project3_4.html', 'project3_5.html', 'project3_6.html',
    'project3_7.html', 'project3_8.html', 'project3_9.html'
];

for (let p of projects) {
    if (!fs.existsSync(p)) continue;
    let content = fs.readFileSync(p, 'utf8');

    // Remove the old gallery grid blocks exactly
    // We look for the start, and since we know exactly what we injected,
    // we can use a more forgiving regex that stops at the next known element
    
    // The gallery block starts with: <div class="gallery-grid"
    // And ends right before: <!-- Transition Analysis Card --> OR <div class="transition-analysis-card"
    
    // Replace all occurrences of the gallery grid block
    let newContent = content.replace(/<div class="gallery-grid" style="margin-top: 30px; margin-bottom: 30px;">[\s\S]*?(?=<!-- Transition Analysis Card -->|<div class="transition-analysis-card"|<\/div>\s*<\/section>)/g, '');

    // Just in case there are multiple, or it's followed by another gallery-grid
    newContent = newContent.replace(/<div class="gallery-grid"[^>]*>[\s\S]*?(?=<!-- Transition Analysis Card -->|<div class="transition-analysis-card"|<\/div>\s*<\/section>|<div class="gallery-grid")/g, '');
    
    // Also, clean up multiple consecutive newlines
    newContent = newContent.replace(/\n\s*\n\s*\n/g, '\n\n');

    if (newContent !== content) {
        fs.writeFileSync(p, newContent, 'utf8');
        console.log('Cleaned ' + p);
    }
}
