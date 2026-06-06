// Book Pages Array (Contains all 27 pages in sequence)
const bookPages = [
    "index.html",
    "dedication.html",
    "opening.html",
    "about.html",
    "vision.html",
    "philosophy.html",
    "roadmap.html",
    "toc.html",
    "section1.html",
    "project1_1.html",
    "project1_2.html",
    "project1_3.html",
    "section2.html",
    "project2_1.html",
    "project2_2.html",
    "project2_3.html",
    "section3.html",
    "project3_1.html",
    "project3_2.html",
    "project3_3.html",
    "project3_4.html",
    "project3_5.html",
    "project3_6.html",
    "project3_7.html",
    "project3_8.html",
    "project3_9.html",
    "section4.html",
    "section5.html",
    "conclusion.html"
];

// Document setup on page load
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Identify Current Page and Index
    const path = window.location.pathname;
    const currentFilename = path.split('/').pop() || "index.html";
    
    let isBookletPage = true;
    let pageIndex = bookPages.indexOf(currentFilename);
    if (pageIndex === -1) {
        // Fallback checks for development URLs like '/' or index.html
        if (currentFilename === "" || currentFilename === "/" || currentFilename === "index.html") {
            pageIndex = 0;
        } else {
            isBookletPage = false;
        }
    }

    // Apply Entry Transition Class to Content wrapper
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.classList.add('page-flip-enter');
    }

    if (isBookletPage) {
        // 3. Update Page Progress Bar
        const progressFill = document.querySelector('.page-progress-fill');
        if (progressFill) {
            const percentage = (pageIndex / (bookPages.length - 1)) * 100;
            progressFill.style.width = `${percentage}%`;
        }

        // 4. Update Page Numbers Tag
        const pageNumberTag = document.querySelector('.page-number-tag');
        if (pageNumberTag) {
            pageNumberTag.textContent = `صفحة ${pageIndex + 1} من ${bookPages.length}`;
        }

        // 5. Setup Previous and Next Arrow links
        const prevArrow = document.querySelector('.prev-arrow');
        const nextArrow = document.querySelector('.next-arrow');
        
        if (prevArrow && pageIndex > 0) {
            prevArrow.setAttribute('href', bookPages[pageIndex - 1]);
        }
        if (nextArrow && pageIndex < bookPages.length - 1) {
            nextArrow.setAttribute('href', bookPages[pageIndex + 1]);
        }

        // 6. Sidebar and Pagination active state synchronization
        const navItems = document.querySelectorAll('.nav-item');
        if (navItems.length > 0) {
            // Map page index to sidebar category indexes
            let activeNavIndex = 0; // default cover
            if (pageIndex >= 1 && pageIndex <= 7) {
                activeNavIndex = 1; // about/toc
            } else if (pageIndex >= 8 && pageIndex <= 11) {
                activeNavIndex = 2; // section 1 (digital products)
            } else if (pageIndex >= 12 && pageIndex <= 15) {
                activeNavIndex = 3; // section 2 (grad projects)
            } else if (pageIndex >= 16 && pageIndex <= 25) {
                activeNavIndex = 4; // section 3 (annual projects)
            } else if (pageIndex === 26) {
                activeNavIndex = 5; // section 4 (impact/dashboard)
            } else if (pageIndex === 27) {
                activeNavIndex = 6; // section 5 (future)
            } else if (pageIndex === 28) {
                activeNavIndex = 7; // conclusion
            }

            navItems.forEach((item, index) => {
                if (index === activeNavIndex) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });

            // Sync bottom pagination dots dynamically
            const paginationDots = document.querySelectorAll('.pagination-dot');
            paginationDots.forEach((dot, index) => {
                if (index === activeNavIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    } else {
        // For non-booklet pages, hide booklet-specific elements
        const pageNumberTag = document.querySelector('.page-number-tag');
        if (pageNumberTag) {
            pageNumberTag.style.display = 'none';
        }
        const progressBarContainer = document.querySelector('.page-progress-bar-container');
        if (progressBarContainer) {
            progressBarContainer.style.display = 'none';
        }
    }

    // 7. Page Turn Transition Click Interceptors
    const pageLinks = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"])');
    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetHref = link.getAttribute('href');
            // Check if this links to one of our booklet pages
            if (bookPages.includes(targetHref) || targetHref === "index.html") {
                e.preventDefault();
                if (mainContent) {
                    mainContent.classList.remove('page-flip-enter');
                    mainContent.classList.add('page-flip-exit');
                }
                setTimeout(() => {
                    window.location.href = targetHref;
                }, 250); // Wait for turn animation to finish (faster transition)
            }
        });
    });

    // Handle back/forward cache (bfcache) restore
    window.addEventListener('pageshow', (event) => {
        if (mainContent) {
            mainContent.classList.remove('page-flip-exit');
            mainContent.classList.add('page-flip-enter');
        }
    });

    // 8. Dashboard Tab Switcher
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            const parent = btn.closest('.dashboard-details-panel');
            if (parent) {
                // Remove active classes
                parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                parent.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
                
                // Add active classes
                btn.classList.add('active');
                const targetPanel = parent.querySelector(`#${targetId}`);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
            }
        });
    });

    // 9. Custom Interactive Event Handlers (E.g. Chatbot inside project1_2)
    setupInteractiveFeatures();
});

/* ==========================================================================
   INTERACTIVE WORKSPACES SETUP
   ========================================================================== */
function setupInteractiveFeatures() {
    // Interactive Chatbot Setup
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    
    if (chatMessages && chatInput) {
        // Predefined dialogue responses
        const botDialogueMap = {
            "غير المنهجية": "هو حاضنة رقمية أكاديمية تضم مشاريع المساعدات الذكية (Chatbots) التي طوّرها طلبة القسم لمعالجة وتصميم حلول ذكية لقضايا مجتمعية وتنموية.",
            "اللامنهجية": "هو حاضنة رقمية أكاديمية تضم مشاريع المساعدات الذكية (Chatbots) التي طوّرها طلبة القسم لمعالجة وتصميم حلول ذكية لقضايا مجتمعية وتنموية.",
            "رفيق": "رفيق هو ميسر تربوي ذكي، عبارة عن منصة رقمية تدعم الشباب والمربين في التخطيط للمبادرات التربوية باستخدام الذكاء الاصطناعي.",
            "مستقبل": "نهدف للتحول من مجرد مشاريع أكاديمية طلابية إلى منظومة تربوية مستدامة ومؤثرة على الصعيد المجتمعي والوطني.",
            "مشاريع": "يمكنك تصفح مشاريع الطلاب المتميزة عبر صفحة المشاريع، والتي تتنوع بين منصات تفاعلية، وتطبيقات واقع معزز، وروبوتات تعليمية.",
            "انضمام": "يمكنك الانضمام إلينا والمشاركة في مبادراتنا من خلال التواصل معنا عبر صفحة التواصل أو زيارة مقر القسم في الجامعة."
        };

        window.sendSuggestion = function(text) {
            appendMessage(text, 'user');
            respondAsBot(text);
        };

        window.sendChatMessage = function() {
            const text = chatInput.value.trim();
            if (!text) return;
            appendMessage(text, 'user');
            chatInput.value = '';
            respondAsBot(text);
        };

        window.handleChatKey = function(event) {
            if (event.key === 'Enter') {
                window.sendChatMessage();
            }
        };

        function appendMessage(text, sender) {
            const msgDiv = document.createElement('div');
            msgDiv.classList.add('msg', sender === 'user' ? 'user-msg' : 'bot-msg');
            
            const avatar = document.createElement('div');
            avatar.classList.add('msg-avatar');
            avatar.innerHTML = sender === 'user' ? '<i data-lucide="user"></i>' : '<i data-lucide="bot"></i>';
            
            const bubble = document.createElement('div');
            bubble.classList.add('msg-bubble');
            bubble.innerHTML = `<p>${text}</p>`;
            
            msgDiv.appendChild(avatar);
            msgDiv.appendChild(bubble);
            chatMessages.appendChild(msgDiv);
            
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function respondAsBot(userInput) {
            setTimeout(() => {
                let answer = "أهلاً بك! أنا مساعد EduBot الذكي الخاص بمختبر التربية غير المنهجية. كيف يمكنني إرشادك اليوم حول دراستنا؟";
                const normalized = userInput.trim();
                
                for (const [key, val] of Object.entries(botDialogueMap)) {
                    if (normalized.includes(key) || key.includes(normalized)) {
                        answer = val;
                        break;
                    }
                }
                appendMessage(answer, 'bot');
            }, 650);
        }
    }
}
