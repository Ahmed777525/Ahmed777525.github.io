// ============================================
// بيانات المهارات
// ============================================

const skills = [
    {
        category: 'الواجهة الخلفية',
        icon: '💻',
        items: ['PHP', 'Laravel', 'REST APIs', 'Authentication'],
        description: 'بناء واجهات برمجية قوية وآمنة مع أفضل الممارسات'
    },
    {
        category: 'الواجهة الأمامية',
        icon: '⚡',
        items: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
        description: 'تصميم واجهات مستخدم تفاعلية وسلسة'
    },
    {
        category: 'الأدوات والقواعد',
        icon: '🗄️',
        items: ['MySQL', 'Git', 'GitHub'],
        description: 'إدارة قواعد البيانات والتحكم في الإصدارات'
    },
    {
        category: 'الذكاء الاصطناعي',
        icon: '✨',
        items: ['Code Quality', 'Data Analysis'],
        description: 'استخدام متوسط لأدوات AI لتحسين جودة الكود'
    },
    {
        category: 'القيادة والإدارة',
        icon: '👥',
        items: ['Agile', 'Team Leadership', 'Project Management'],
        description: 'إدارة فرق التطوير وضمان جودة المشاريع'
    },
    {
        category: 'مهارات ناعمة',
        icon: '❤️',
        items: ['Problem Solving', 'Communication', 'Teamwork'],
        description: 'حل المشكلات والتواصل الفعال والعمل الجماعي'
    }
];

// ============================================
// بيانات المشاريع
// ============================================
// يمكنك إضافة صور من خلال تعديل خاصية 'image'
// استخدم رابط صورة مباشر أو emoji

const projects = [
    {
        id: 1,
        title: 'بوابة إلكترونية متكاملة للجامعة',
        description: 'نظام إدارة شامل لجميع العمليات الأكاديمية والإدارية',
        image: '🎓',
        achievements: [
            'أتمتة نظام التسجيل لخدمة 5 فئات من المستخدمين',
            'تقليل وقت التسجيل بشكل ملحوظ',
            'بناء واجهات برمجية آمنة ونظام تسجيل دخول متقدم'
        ],
        technologies: ['Laravel', 'Vue.js', 'MySQL', 'REST APIs']
    },
    {
        id: 2,
        title: 'منصة B2B لبيع وإنتاج الأرز',
        description: 'منصة رقمية لربط المنتجين والتجار مع أدوات تحليلية متقدمة',
        image: '🌾',
        achievements: [
            'بناء منصة أعمال متكاملة',
            'تطوير تقارير ذكية توفر رؤى قيمة',
            'إنشاء لوحة تحكم إدارية متقدمة'
        ],
        technologies: ['Laravel', 'Vue.js', 'MySQL', 'Smart Reports']
    },
    {
        id: 3,
        title: 'قيادة فريق التطوير',
        description: 'إدارة فريق من 3 مطورين باستخدام منهجية Agile',
        image: '🚀',
        achievements: [
            'توزيع المهام بفعالية ومتابعة التقدم بشكل دوري',
            'مراجعة الأكواد وضمان الالتزام بأفضل الممارسات',
            'تسليم المشاريع في الوقت المحدد مع جودة عالية'
        ],
        technologies: ['Agile', 'Code Review', 'Quality Assurance']
    }
];

// ============================================
// دالة لتحميل المهارات
// ============================================

function loadSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    skillsGrid.innerHTML = '';

    skills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.innerHTML = `
            <div class="skill-icon">${skill.icon}</div>
            <h3 class="skill-category">${skill.category}</h3>
            <div class="skill-items">
                ${skill.items.map(item => `<span class="skill-item">${item}</span>`).join('')}
            </div>
            <p class="skill-description">${skill.description}</p>
        `;
        skillsGrid.appendChild(skillCard);
    });
}

// ============================================
// دالة لتحميل المشاريع
// ============================================

function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = '';

    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <div class="project-image">${project.image}</div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <button class="project-view-btn" onclick="openProjectModal(${project.id})">عرض التفاصيل</button>
            </div>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// ============================================
// دالة لفتح نافذة تفاصيل المشروع
// ============================================

function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2 class="modal-title">${project.title}</h2>
        <div class="modal-image">${project.image}</div>
        <p class="modal-description">${project.description}</p>
        
        <div class="modal-achievements">
            <h3>الإنجازات:</h3>
            <ul>
                ${project.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-achievements">
            <h3>التقنيات المستخدمة:</h3>
            <div class="modal-tech">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

// ============================================
// دالة لإغلاق النافذة المنبثقة
// ============================================

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
}

// إغلاق النافذة عند النقر على X
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.onclick = closeModal;
    }

    // إغلاق النافذة عند النقر خارجها
    window.onclick = function(event) {
        const modal = document.getElementById('projectModal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }

    // تحميل البيانات عند تحميل الصفحة
    loadSkills();
    loadProjects();
});

// ============================================
// دالة تبديل اللغة
// ============================================

function toggleLanguage() {
    const html = document.documentElement;
    const currentLang = html.getAttribute('lang');
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    const newDir = newLang === 'ar' ? 'rtl' : 'ltr';

    html.setAttribute('lang', newLang);
    html.setAttribute('dir', newDir);

    // تحديث النصوص
    updateLanguage(newLang);

    // حفظ اللغة المختارة
    localStorage.setItem('language', newLang);
}

// ============================================
// دالة تحديث النصوص حسب اللغة
// ============================================

function updateLanguage(lang) {
    const translations = {
        ar: {
            'nav-skills': 'المهارات',
            'nav-projects': 'المشاريع',
            'nav-contact': 'التواصل',
            'lang-toggle': 'EN',
            'badge': '🚀 مطور Full Stack | Laravel & Vue.js',
            'hero-title': 'منخصص في بناء Full Stack حلول ويب مبتكرة',
            'hero-subtitle': 'مطور Full Stack ديناميكي ومبتكر، متخصص في تطوير تطبيقات الويب باستخدام Laravel و Vue.js، مع خبرة مثبتة في قيادة فرق تطوير صغيرة.',
            'btn-contact': 'ابدأ التواصل',
            'skills-title': 'المهارات التقنية',
            'projects-title': 'المشاريع',
            'contact-title': 'دعنا نتواصل',
            'contact-subtitle': 'أنا مهتم بفرص العمل الحر والتعاون مع الشركات الرائدة في المملكة العربية السعودية',
            'btn-email': '📧 البريد الإلكتروني',
            'btn-linkedin': '💼 LinkedIn',
            'btn-github': '💻 GitHub',
            'footer': '© 2024 Ahmed Dawood. جميع الحقوق محفوظة.'
        },
        en: {
            'nav-skills': 'Skills',
            'nav-projects': 'Projects',
            'nav-contact': 'Contact',
            'lang-toggle': 'AR',
            'badge': '🚀 Full Stack Developer | Laravel & Vue.js',
            'hero-title': 'Specialized in Building Innovative Full Stack Web Solutions',
            'hero-subtitle': 'Dynamic and innovative Full Stack Developer specializing in web application development using Laravel and Vue.js, with proven experience in leading small development teams.',
            'btn-contact': 'Start Contact',
            'skills-title': 'Technical Skills',
            'projects-title': 'Projects',
            'contact-title': 'Let\'s Connect',
            'contact-subtitle': 'I\'m interested in freelance opportunities and collaborating with leading companies in Saudi Arabia',
            'btn-email': '📧 Email',
            'btn-linkedin': '💼 LinkedIn',
            'btn-github': '💻 GitHub',
            'footer': '© 2024 Ahmed Dawood. All rights reserved.'
        }
    };

    // تحديث النصوص في الصفحة
    const elements = {
        'nav-skills': document.querySelector('a[href="#skills"]'),
        'nav-projects': document.querySelector('a[href="#projects"]'),
        'nav-contact': document.querySelector('a[href="#contact"]'),
        'lang-toggle': document.querySelector('.lang-toggle'),
        'badge': document.querySelector('.badge'),
        'hero-title': document.querySelector('.hero-title'),
        'hero-subtitle': document.querySelector('.hero-subtitle'),
        'skills-title': document.querySelectorAll('.section-title')[0],
        'projects-title': document.querySelectorAll('.section-title')[1],
        'contact-title': document.querySelectorAll('.section-title')[2],
        'contact-subtitle': document.querySelector('.contact-subtitle'),
        'footer': document.querySelector('.footer p')
    };

    for (const [key, element] of Object.entries(elements)) {
        if (element && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    }

    // تحديث أزرار التواصل
    const contactButtons = document.querySelectorAll('.contact-buttons .btn');
    if (contactButtons.length >= 3) {
        contactButtons[0].textContent = translations[lang]['btn-email'];
        contactButtons[1].textContent = translations[lang]['btn-linkedin'];
        contactButtons[2].textContent = translations[lang]['btn-github'];
    }
}

// تحميل اللغة المحفوظة عند فتح الصفحة
window.addEventListener('load', function() {
    const savedLang = localStorage.getItem('language') || 'ar';
    if (savedLang !== 'ar') {
        toggleLanguage();
    }
});
