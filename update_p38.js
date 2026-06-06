const fs = require('fs');

const p3_8_new = `                <h2 class="section-title">مشروع <span class="cyan-neon-text">أثَر</span></h2>
                <p class="section-subtitle">منصة تربوية ذكية لتحويل الاستهلاك الرقمي إلى أنشطة وتحديات ميدانية واقعية</p>

                <!-- Project Metadata Bar -->
                <div class="project-metadata-bar glass-card">
                    <div class="meta-item"><i data-lucide="user"></i> <span><strong>اسم الطالب:</strong> محمد بشير</span></div>
                    <div class="meta-item"><i data-lucide="user-check"></i> <span><strong>المشرف:</strong> د. دعاء مقاري</span></div>
                    <div class="meta-item"><i data-lucide="calendar"></i> <span><strong>تاريخ التنفيذ:</strong> 07.06.2026</span></div>
                </div>

                <div class="dashboard-layout">
                    <!-- Right Column: Details Panel with Tabs -->
                    <div class="dashboard-details-panel">
                        <!-- Navigation Tabs -->
                        <div class="dashboard-tabs">
                            <button class="tab-btn active" data-tab="tab-intro">
                                <i data-lucide="info"></i>
                                <span>التعريف والرسالة</span>
                            </button>
                            <button class="tab-btn" data-tab="tab-goals">
                                <i data-lucide="target"></i>
                                <span>الأهداف والأنشطة</span>
                            </button>
                            <button class="tab-btn" data-tab="tab-future">
                                <i data-lucide="package"></i>
                                <span>المنتج والأثر</span>
                            </button>
                        </div>

                        <!-- Tab Contents -->
                        <div class="dashboard-tab-content">
                            <!-- Tab 1: التعريف والرسالة -->
                            <div class="tab-panel active" id="tab-intro">
                                <div class="dashboard-card glass-card" style="grid-column: span 2;">
                                    <h4><i data-lucide="info"></i> فكرة المشروع</h4>
                                    <p>منصة تربوية ذكية تحوّل وقت استخدام الهاتف إلى أنشطة واقعية مفيدة من خلال تحديات تفاعلية ودعم مجتمعي.</p>
                                </div>
                                <div class="dashboard-card glass-card">
                                    <h4><i data-lucide="alert-triangle"></i> المشكلة التي يعالجها</h4>
                                    <p>يعالج ظاهرة الإفراط في استخدام الهواتف الذكية وضعف التفاعل الاجتماعي.</p>
                                </div>
                                <div class="dashboard-card glass-card">
                                    <h4><i data-lucide="users"></i> الفئة المستهدفة</h4>
                                    <p>كافة الفئات العمرية.</p>
                                </div>
                            </div>

                            <!-- Tab 2: الأهداف والأنشطة -->
                            <div class="tab-panel" id="tab-goals">
                                <div class="dashboard-card glass-card">
                                    <h4><i data-lucide="target"></i> الأهداف</h4>
                                    <p>تعزيز التفاعل الواقعي، وتنمية المسؤولية الاجتماعية والمهارات الحياتية.</p>
                                </div>
                                <div class="dashboard-card glass-card">
                                    <h4><i data-lucide="activity"></i> الأنشطة</h4>
                                    <p>تحديات وأنشطة واقعية (تطوع، تواصل مباشر، حماية البيئة).</p>
                                </div>
                            </div>

                            <!-- Tab 3: المنتج والأثر -->
                            <div class="tab-panel single-col" id="tab-future">
                                <div class="dashboard-card glass-card">
                                    <h4><i data-lucide="package"></i> المنتج النهائي</h4>
                                    <p>منصة تربوية ذكية وتحديات تفاعلية.</p>
                                </div>
                                <div class="dashboard-card glass-card" style="padding: 10px 15px;">
                                    <h4><i data-lucide="heart"></i> الأثر الذي حققه المشروع</h4>
                                    <p style="font-size:12px; line-height:1.4;">
                                        تحويل الاستهلاك الرقمي إلى أعمال ذات أثر حقيقي وبناء علاقات إيجابية بين أفراد المجتمع.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Left Column: Visual Mockup & Platform Status -->
                    <div class="dashboard-interactive-panel glass-card" style="justify-content: center;">
                        <div class="interactive-preview-box">
                            <i data-lucide="smartphone" style="width: 44px; height: 44px; margin-bottom: 5px; color: var(--accent-cyan);"></i>
                            <h4>مشروع أثَر</h4>
                            <p>منصة تربوية ذكية لتحويل الاستهلاك الرقمي إلى أنشطة واقعية.</p>
                            <div class="mockup-features">
                                <span class="feature-tag"><i data-lucide="users" style="width:12px; height:12px;"></i> تفاعل واقعي</span>
                                <span class="feature-tag"><i data-lucide="heart" style="width:12px; height:12px;"></i> مسؤولية اجتماعية</span>
                            </div>
                        </div>
                    </div>
                </div>`;

function replaceInner(filename, newContent) {
    let content = fs.readFileSync(filename, 'utf8');
    const startTag = '<div class="section-container">';
    const endTagStr = '<!-- Transition Analysis Card -->';
    const endTagAlt = '<div class="transition-analysis-card"';
    
    let startIndex = content.indexOf(startTag);
    let endIndex = content.indexOf(endTagStr);
    if (endIndex === -1) endIndex = content.indexOf(endTagAlt);
    
    // Check if transition card is not found
    if (endIndex === -1) {
        // Fallback to closing tag of section-container
        endIndex = content.lastIndexOf('</div>\\s*</section>');
        if (endIndex === -1) {
            endIndex = content.lastIndexOf('</section>');
            endIndex = content.lastIndexOf('</div>', endIndex - 1);
        }
    }
    
    if (startIndex !== -1 && endIndex !== -1) {
        let prefix = content.substring(0, startIndex + startTag.length) + '\\n';
        let suffix = '\\n                ' + content.substring(endIndex);
        fs.writeFileSync(filename, prefix + newContent + suffix, 'utf8');
        console.log('Replaced inner content of ' + filename);
    } else {
        console.log('Could not find boundaries in ' + filename);
    }
}

replaceInner('project3_8.html', p3_8_new);
