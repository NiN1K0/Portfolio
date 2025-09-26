/**
 * 多语言配置文件
 * Language configuration file
 */

const translations = {
    'zh-CN': {
        // 页面标题和meta
        'pageTitle': 'Python Developer - 个人作品集',
        'metaDescription': 'Python开发者个人作品集 - 专注消息中间件、实时数据处理、高可用架构设计，展示技术项目和开发经验',
        'metaKeywords': 'Python开发者, 个人作品集, 消息中间件, 实时数据处理, 高可用架构, 后端开发, 全栈开发',
        
        // 导航栏
        'navHome': '首页',
        'navAbout': '关于我',
        'navProjects': '项目',
        'navContact': '联系',
        
        // 首页
        'heroTitle': 'Python Developer',
        'heroSubtitle': '专注于消息中间件、实时数据处理、高可用架构设计',
        'ctaButton': '查看我的作品',
        
        // 关于我
        'aboutTitle': '关于我',
        'aboutDescription': '<strong>Python Developer</strong>，擅长消息中间件、实时数据处理、高可用架构设计。喜欢Rust、幸运星、孤独摇滚、摇曳露营。',
        'skillsTitle': '技能专长',
        'experienceTitle': '专业经历',
        'achievementsTitle': '个人成就',
        'profileAlt': '个人照片',
        
        // 时间线
        'timeline1': '<h4>清华大学</h4><p>计算机科学与技术 本科</p>',
        'timeline2': '<h4>斯坦福大学</h4><p>计算机科学 硕士</p>',
        'timeline3': '<h4>Google</h4><p>软件工程师</p>',
        'timeline4': '<h4>OpenAI</h4><p>软件工程师</p>',
        
        // 成就
        'achievement1': '清华大学优秀毕业生',
        'achievement2': '微软MVP',
        'achievement3': '华为开发者认证',
        
        // 项目
        'projectsTitle': '我的项目',
        'project1Title': '分布式消息中间件',
        'project1Desc': '基于Python开发的高性能消息队列系统，支持百万级并发',
        'project2Title': '实时数据处理平台',
        'project2Desc': '基于MongoDB和ElasticSearch的实时数据分析和处理系统',
        'project3Title': '高可用架构监控系统',
        'project3Desc': '基于Rust和Python的分布式系统监控和故障自愈平台',
        'viewDemo': '查看演示',
        'viewSource': '源代码',
        
        // 联系
        'contactTitle': '联系我',
        'contactSubtitle': '如果您对我的工作感兴趣，请随时联系我！',
        'contactEmail': '邮箱：',
        'contactWebsite': '个人网页：',
        'formName': '姓名',
        'formEmail': '邮箱',
        'formMessage': '留言',
        'submitButton': '发送消息',
        'sending': '发送中...',
        'sendSuccess': '消息发送成功！我会尽快回复您。',
        
        // 页脚
        'copyright': '© 2024 Python Developer. 保留所有权利.',
        'personalWebsite': '个人网页',
        'github': 'GitHub',
        'linkedin': 'LinkedIn',
        
        // 通知
        'formValidationError': '请填写所有必填字段',
        'networkError': '网络错误，请稍后重试'
    },
    
    'en': {
        // 页面标题和meta
        'pageTitle': 'Python Developer - Portfolio',
        'metaDescription': 'Python Developer Portfolio - Focus on message middleware, real-time data processing, high-availability architecture design, showcasing technical projects and development experience',
        'metaKeywords': 'Python Developer, Portfolio, Message Middleware, Real-time Data Processing, High-availability Architecture, Backend Development, Full-stack Development',
        
        // 导航栏
        'navHome': 'Home',
        'navAbout': 'About',
        'navProjects': 'Projects',
        'navContact': 'Contact',
        
        // 首页
        'heroTitle': 'Python Developer',
        'heroSubtitle': 'Focus on Message Middleware, Real-time Data Processing, High-availability Architecture',
        'ctaButton': 'View My Work',
        
        // 关于我
        'aboutTitle': 'About Me',
        'aboutDescription': '<strong>Python Developer</strong>, specializing in message middleware, real-time data processing, and high-availability architecture design. Like Rust, Lucky Star, Bocchi the Rock, Yuru Camp.',
        'skillsTitle': 'Skills',
        'experienceTitle': 'Experience',
        'achievementsTitle': 'Achievements',
        'profileAlt': 'Profile Photo',
        
        // 时间线
        'timeline1': '<h4>Tsinghua University</h4><p>Computer Science & Technology, Bachelor</p>',
        'timeline2': '<h4>Stanford University</h4><p>Computer Science, Master</p>',
        'timeline3': '<h4>Google</h4><p>Software Engineer</p>',
        'timeline4': '<h4>OpenAI</h4><p>Software Engineer</p>',
        
        // 成就
        'achievement1': 'Outstanding Graduate of Tsinghua University',
        'achievement2': 'Microsoft MVP',
        'achievement3': 'Huawei Developer Certification',
        
        // 项目
        'projectsTitle': 'My Projects',
        'project1Title': 'Distributed Message Middleware',
        'project1Desc': 'High-performance message queue system based on Python, supporting millions of concurrent connections',
        'project2Title': 'Real-time Data Processing Platform',
        'project2Desc': 'Real-time data analysis and processing system based on MongoDB and ElasticSearch',
        'project3Title': 'High-availability Architecture Monitoring System',
        'project3Desc': 'Distributed system monitoring and self-healing platform based on Rust and Python',
        'viewDemo': 'View Demo',
        'viewSource': 'Source Code',
        
        // 联系
        'contactTitle': 'Contact Me',
        'contactSubtitle': 'If you are interested in my work, please feel free to contact me!',
        'contactEmail': 'Email: ',
        'contactWebsite': 'Website: ',
        'formName': 'Name',
        'formEmail': 'Email',
        'formMessage': 'Message',
        'submitButton': 'Send Message',
        'sending': 'Sending...',
        'sendSuccess': 'Message sent successfully! I will reply to you as soon as possible.',
        
        // 页脚
        'copyright': '© 2024 Python Developer. All rights reserved.',
        'personalWebsite': 'Personal Website',
        'github': 'GitHub',
        'linkedin': 'LinkedIn',
        
        // 通知
        'formValidationError': 'Please fill in all required fields',
        'networkError': 'Network error, please try again later'
    }
};

// 当前语言设置
let currentLanguage = 'zh-CN';

/**
 * 获取翻译文本
 * Get translation text
 */
function getTranslation(key, language = currentLanguage) {
    return translations[language][key] || translations['zh-CN'][key] || key;
}

/**
 * 切换语言
 * Switch language
 */
function switchLanguage(language) {
    if (language !== currentLanguage && translations[language]) {
        currentLanguage = language;
        updatePageLanguage();
        saveLanguagePreference(language);
    }
}

/**
 * 保存语言偏好
 * Save language preference
 */
function saveLanguagePreference(language) {
    localStorage.setItem('preferredLanguage', language);
}

/**
 * 获取保存的语言偏好
 * Get saved language preference
 */
function getSavedLanguagePreference() {
    return localStorage.getItem('preferredLanguage') || 'zh-CN';
}

/**
 * 更新页面语言
 * Update page language
 */
function updatePageLanguage() {
    // 更新HTML lang属性
    document.documentElement.lang = currentLanguage;
    
    // 更新页面标题
    document.title = getTranslation('pageTitle');
    
    // 更新meta标签
    updateMetaTags();
    
    // 更新导航栏
    updateNavigation();
    
    // 更新主要内容
    updateMainContent();
    
    // 更新页脚
    updateFooter();
    
    // 更新联系表单
    updateContactForm();
}

/**
 * 更新meta标签
 * Update meta tags
 */
function updateMetaTags() {
    // 更新description
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
        descriptionMeta.content = getTranslation('metaDescription');
    }
    
    // 更新keywords
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywordsMeta) {
        keywordsMeta.content = getTranslation('metaKeywords');
    }
}

/**
 * 更新导航栏
 * Update navigation
 */
function updateNavigation() {
    // 更新导航链接
    const navLinks = {
        'home': getTranslation('navHome'),
        'about': getTranslation('navAbout'),
        'projects': getTranslation('navProjects'),
        'contact': getTranslation('navContact')
    };
    
    Object.keys(navLinks).forEach(section => {
        const link = document.querySelector(`a[href="#${section}"]`);
        if (link) {
            link.textContent = navLinks[section];
        }
    });
}

/**
 * 更新主要内容
 * Update main content
 */
function updateMainContent() {
    // 更新首页
    updateHeroSection();
    
    // 更新关于我
    updateAboutSection();
    
    // 更新项目
    updateProjectsSection();
    
    // 更新联系
    updateContactSection();
}

/**
 * 更新首页
 * Update hero section
 */
function updateHeroSection() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const ctaButton = document.querySelector('.cta-button');
    
    if (heroTitle) heroTitle.textContent = getTranslation('heroTitle');
    if (heroSubtitle) heroSubtitle.textContent = getTranslation('heroSubtitle');
    if (ctaButton) ctaButton.textContent = getTranslation('ctaButton');
}

/**
 * 更新关于我
 * Update about section
 */
function updateAboutSection() {
    // 更新标题
    const aboutTitle = document.querySelector('#about .section-title');
    if (aboutTitle) aboutTitle.textContent = getTranslation('aboutTitle');
    
    // 更新描述
    const aboutDescription = document.querySelector('.about-text > p');
    if (aboutDescription) {
        aboutDescription.innerHTML = getTranslation('aboutDescription');
    }
    
    // 更新技能部分
    const skillsTitle = document.querySelector('.skills h3');
    if (skillsTitle) skillsTitle.textContent = getTranslation('skillsTitle');
    
    // 更新时间线标题
    const experienceTitle = document.querySelector('.experience h3');
    if (experienceTitle) experienceTitle.textContent = getTranslation('experienceTitle');
    
    // 更新时间线内容
    updateTimelineContent();
    
    // 更新成就标题
    const achievementsTitle = document.querySelector('.achievements h3');
    if (achievementsTitle) achievementsTitle.textContent = getTranslation('achievementsTitle');
    
    // 更新成就内容
    updateAchievementsContent();
    
    // 更新图片alt文本
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) profileImage.alt = getTranslation('profileAlt');
}

/**
 * 更新时间线内容
 * Update timeline content
 */
function updateTimelineContent() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineKeys = ['timeline1', 'timeline2', 'timeline3', 'timeline4'];
    
    timelineItems.forEach((item, index) => {
        const content = item.querySelector('.timeline-content');
        if (content && timelineKeys[index]) {
            content.innerHTML = getTranslation(timelineKeys[index]);
        }
    });
}

/**
 * 更新成就内容
 * Update achievements content
 */
function updateAchievementsContent() {
    const achievementItems = document.querySelectorAll('.achievement-item .achievement-text');
    const achievementKeys = ['achievement1', 'achievement2', 'achievement3'];
    
    achievementItems.forEach((item, index) => {
        if (item && achievementKeys[index]) {
            item.textContent = getTranslation(achievementKeys[index]);
        }
    });
}

/**
 * 更新项目部分
 * Update projects section
 */
function updateProjectsSection() {
    // 更新标题
    const projectsTitle = document.querySelector('#projects .section-title');
    if (projectsTitle) projectsTitle.textContent = getTranslation('projectsTitle');
    
    // 更新项目内容
    updateProjectContent();
}

/**
 * 更新项目内容
 * Update project content
 */
function updateProjectContent() {
    const projectCards = document.querySelectorAll('.project-card');
    const projectKeys = [
        { title: 'project1Title', desc: 'project1Desc' },
        { title: 'project2Title', desc: 'project2Desc' },
        { title: 'project3Title', desc: 'project3Desc' }
    ];
    
    projectCards.forEach((card, index) => {
        if (projectKeys[index]) {
            const title = card.querySelector('h3');
            const desc = card.querySelector('p');
            const demoLink = card.querySelector('.project-link:nth-child(1)');
            const sourceLink = card.querySelector('.project-link:nth-child(2)');
            
            if (title) title.textContent = getTranslation(projectKeys[index].title);
            if (desc) desc.textContent = getTranslation(projectKeys[index].desc);
            if (demoLink) demoLink.textContent = getTranslation('viewDemo');
            if (sourceLink) sourceLink.textContent = getTranslation('viewSource');
        }
    });
}

/**
 * 更新联系部分
 * Update contact section
 */
function updateContactSection() {
    // 更新标题
    const contactTitle = document.querySelector('#contact .section-title');
    if (contactTitle) contactTitle.textContent = getTranslation('contactTitle');
    
    // 更新副标题
    const contactSubtitle = document.querySelector('.contact-info p');
    if (contactSubtitle) contactSubtitle.textContent = getTranslation('contactSubtitle');
    
    // 更新联系信息标签
    const contactLabels = document.querySelectorAll('.contact-label');
    if (contactLabels[0]) contactLabels[0].textContent = getTranslation('contactEmail');
    if (contactLabels[1]) contactLabels[1].textContent = getTranslation('contactWebsite');
}

/**
 * 更新联系表单
 * Update contact form
 */
function updateContactForm() {
    // 更新表单标签
    const nameLabel = document.querySelector('label[for="name"]');
    const emailLabel = document.querySelector('label[for="email"]');
    const messageLabel = document.querySelector('label[for="message"]');
    const submitButton = document.querySelector('.submit-button');
    
    if (nameLabel) nameLabel.textContent = getTranslation('formName');
    if (emailLabel) emailLabel.textContent = getTranslation('formEmail');
    if (messageLabel) messageLabel.textContent = getTranslation('formMessage');
    if (submitButton) submitButton.textContent = getTranslation('submitButton');
    
    // 更新占位符文本
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    
    if (nameInput) nameInput.placeholder = getTranslation('formName');
    if (emailInput) emailInput.placeholder = getTranslation('formEmail');
    if (messageInput) messageInput.placeholder = getTranslation('formMessage');
}

/**
 * 更新页脚
 * Update footer
 */
function updateFooter() {
    // 更新版权信息
    const copyright = document.querySelector('.footer p');
    if (copyright) copyright.innerHTML = getTranslation('copyright');
    
    // 更新社交媒体链接
    updateSocialLinks();
}

/**
 * 更新社交媒体链接
 * Update social media links
 */
function updateSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    const linkTexts = ['personalWebsite', 'github', 'linkedin'];
    
    socialLinks.forEach((link, index) => {
        if (link && linkTexts[index]) {
            link.textContent = getTranslation(linkTexts[index]);
        }
    });
}

/**
 * 初始化语言切换器
 * Initialize language switcher
 */
function initLanguageSwitcher() {
    // 创建语言切换按钮
    const languageSwitcher = document.createElement('div');
    languageSwitcher.className = 'language-switcher';
    languageSwitcher.innerHTML = `
        <button class="lang-btn active" data-lang="zh-CN">中文</button>
        <button class="lang-btn" data-lang="en">EN</button>
    `;
    
    // 添加到导航栏
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        navContainer.appendChild(languageSwitcher);
    }
    
    // 添加事件监听器
    const langButtons = languageSwitcher.querySelectorAll('.lang-btn');
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const language = this.getAttribute('data-lang');
            switchLanguage(language);
            
            // 更新按钮状态
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

/**
 * 初始化语言功能
 * Initialize language functionality
 */
function initLanguage() {
    // 获取保存的语言偏好
    const savedLanguage = getSavedLanguagePreference();
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
    }
    
    // 初始化语言切换器
    initLanguageSwitcher();
    
    // 更新页面语言
    updatePageLanguage();
    
    // 更新语言切换按钮状态
    const activeLangBtn = document.querySelector(`[data-lang="${currentLanguage}"]`);
    if (activeLangBtn) {
        activeLangBtn.classList.add('active');
    }
}

// 导出函数供其他模块使用
window.switchLanguage = switchLanguage;
window.getTranslation = getTranslation;
window.initLanguage = initLanguage;