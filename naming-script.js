// 雅韵 - 专业中文取名工具 - 补充脚本
// 注意：ChineseNamingTool类已在main.js中定义，此处只添加额外功能

// 页面加载完成后的补充初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 加载补充功能...');

    // 添加古风装饰效果
    addAncientDecorations();

    // 优化加载提示文字
    optimizeLoadingText();

    // 添加页面交互效果
    addPageInteractions();
});

/**
 * 添加古风装饰效果
 */
function addAncientDecorations() {
    // 为所有标题添加古风装饰
    const titles = document.querySelectorAll('h2, h3');
    titles.forEach(title => {
        if (!title.querySelector('.ancient-decoration')) {
            const decoration = document.createElement('span');
            decoration.className = 'ancient-decoration';
            decoration.innerHTML = '❋';
            title.appendChild(decoration);
        }
    });

    // 为按钮添加悬停效果
    const buttons = document.querySelectorAll('button, .generate-btn');
    buttons.forEach(btn => {
        if (!btn.classList.contains('enhanced')) {
            btn.classList.add('enhanced');
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        }
    });
}

/**
 * 优化加载提示文字
 */
function optimizeLoadingText() {
    const loadingContent = document.querySelector('.loading-content p');
    if (loadingContent) {
        const poeticTexts = [
            '正在为君精心甄选雅名...',
            '翻阅典籍，寻觅佳字...',
            '参悟五行，推演八字...',
            '斟酌字句，雕琢美名...',
            '🤖 Kimi AI正在为您生成独特的名字...'
        ];

        let textIndex = 0;
        const originalText = loadingContent.innerHTML;

        setInterval(() => {
            if (document.querySelector('.loading-overlay.show')) {
                const currentIndex = textIndex % poeticTexts.length;
                loadingContent.innerHTML = poeticTexts[currentIndex] + '<br><span class="loading-poetry">「 好名如诗，字字珠玑 」</span>';
                textIndex++;
            }
        }, 3000);
    }
}

/**
 * 添加页面交互效果
 */
function addPageInteractions() {
    // 添加滚动显示效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // 观察所有section
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // 添加表单焦点效果
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
}

/**
 * 显示AI服务状态提示
 */
function showAIStatus() {
    if (window.aiUI && window.aiUI.isAIEnabled) {
        console.log('✅ AI服务已启用');
        // 可以在这里添加AI状态指示器
    }
}

// 在主初始化完成后调用
setTimeout(() => {
    showAIStatus();
}, 1000);

console.log('🎨 补充功能加载完成');