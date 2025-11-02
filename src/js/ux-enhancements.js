/**
 * 用户体验增强功能
 */

class UXEnhancements {
    constructor() {
        this.init();
    }

    init() {
        this.addLoadingAnimations();
        this.addFormInteractions();
        this.addKeyboardShortcuts();
        this.addProgressIndicators();
        this.addSuccessAnimations();
        this.addSmartTooltips();
    }

    // 添加加载动画增强
    addLoadingAnimations() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            // 添加进度指示器
            const progressBar = document.createElement('div');
            progressBar.className = 'loading-progress';
            progressBar.innerHTML = `
                <div class="progress-bar">
                    <div class="progress-fill"></div>
                </div>
                <div class="progress-text">正在连接AI服务...</div>
            `;
            loadingOverlay.querySelector('.loading-content').appendChild(progressBar);

            // 模拟进度更新
            window.addEventListener('showLoading', (e) => {
                this.simulateLoadingProgress(e.detail.message);
            });
        }
    }

    // 模拟加载进度
    simulateLoadingProgress(customMessage = '') {
        const progressText = document.querySelector('.progress-text');
        const progressFill = document.querySelector('.progress-fill');

        if (progressText) {
            progressText.textContent = customMessage || '正在生成名字...';
        }

        if (progressFill) {
            progressFill.style.width = '0%';
            let progress = 0;

            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 90) {
                    progress = 90;
                    clearInterval(interval);
                }
                progressFill.style.width = progress + '%';
            }, 200);
        }
    }

    // 添加表单交互增强
    addFormInteractions() {
        // 输入框焦点效果
        const inputs = document.querySelectorAll('input[type="text"], input[type="date"], select');
        inputs.forEach(input => {
            input.addEventListener('focus', (e) => {
                e.target.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', (e) => {
                e.target.parentElement.classList.remove('focused');
            });

            // 输入时显示字符数
            if (input.id === 'surname') {
                this.addCharacterCounter(input, 2);
            }
            if (input.id === 'avoidChars') {
                this.addCharacterCounter(input, 20);
            }
        });

        // 单选按钮选择效果
        const radioItems = document.querySelectorAll('.radio-item');
        radioItems.forEach(item => {
            item.addEventListener('click', () => {
                // 添加选择动画
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    item.style.transform = 'scale(1)';
                }, 100);
            });
        });

        // 复选框选择效果
        const checkboxItems = document.querySelectorAll('.checkbox-item');
        checkboxItems.forEach(item => {
            item.addEventListener('click', () => {
                const checkbox = item.querySelector('input[type="checkbox"]');
                if (checkbox.checked) {
                    item.classList.add('selected');
                } else {
                    item.classList.remove('selected');
                }
            });
        });
    }

    // 添加字符计数器
    addCharacterCounter(input, maxLength) {
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.textContent = `0/${maxLength}`;

        input.parentElement.appendChild(counter);

        input.addEventListener('input', (e) => {
            const length = e.target.value.length;
            counter.textContent = `${length}/${maxLength}`;

            if (length > maxLength * 0.8) {
                counter.classList.add('warning');
            } else {
                counter.classList.remove('warning');
            }
        });
    }

    // 添加键盘快捷键
    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter 提交表单
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                const form = document.getElementById('namingForm');
                if (form) {
                    form.dispatchEvent(new Event('submit'));
                }
            }

            // Escape 键关闭模态框
            if (e.key === 'Escape') {
                const modal = document.getElementById('nameModal');
                if (modal && modal.style.display === 'flex') {
                    closeModal();
                }
            }

            // 数字键1-9快速查看名字详情
            if (e.key >= '1' && e.key <= '9') {
                const nameCards = document.querySelectorAll('.name-card');
                const index = parseInt(e.key) - 1;
                if (nameCards[index]) {
                    nameCards[index].click();
                }
            }
        });
    }

    // 添加进度指示器
    addProgressIndicators() {
        const formSteps = document.querySelectorAll('.form-group');
        formSteps.forEach((step, index) => {
            const stepNumber = document.createElement('div');
            stepNumber.className = 'step-indicator';
            stepNumber.textContent = index + 1;
            step.querySelector('label').prepend(stepNumber);
        });
    }

    // 添加成功动画
    addSuccessAnimations() {
        // 监听名字生成完成事件
        window.addEventListener('namesGenerated', (e) => {
            this.celebrateSuccess();
        });
    }

    // 成功庆祝动画
    celebrateSuccess() {
        // 创建彩纸效果
        this.createConfetti();

        // 显示成功消息
        this.showSuccessMessage();

        // 添加音效（可选）
        this.playSuccessSound();
    }

    // 创建彩纸效果
    createConfetti() {
        const colors = ['#d4af37', '#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.cssText = `
                    position: fixed;
                    top: 10%;
                    left: ${Math.random() * 100}%;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    opacity: 0.8;
                    transform: rotate(${Math.random() * 360}deg);
                    animation: confetti-fall 3s ease-out forwards;
                    z-index: 10000;
                    pointer-events: none;
                `;
                document.body.appendChild(confetti);

                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 50);
        }
    }

    // 显示成功消息
    showSuccessMessage() {
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <div class="success-icon">🎉</div>
            <div class="success-text">AI取名成功！</div>
            <div class="success-subtitle">为您生成了${this.currentNames?.length || 12}个精美名字</div>
        `;
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, rgba(212, 175, 55, 0.95) 0%, rgba(184, 148, 31, 0.95) 100%);
            color: white;
            padding: 30px 40px;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            text-align: center;
            z-index: 10001;
            animation: success-appear 0.5s ease-out;
            backdrop-filter: blur(10px);
        `;

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.animation = 'success-disappear 0.5s ease-in forwards';
            setTimeout(() => {
                message.remove();
            }, 500);
        }, 2000);
    }

    // 播放成功音效
    playSuccessSound() {
        // 这里可以添加音效
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoAAADhBmZkAAIAAADg/wBv/gP+vwP//4P//');
        audio.volume = 0.3;
        audio.play().catch(() => {
            // 忽略音频播放错误
        });
    }

    // 添加智能提示
    addSmartTooltips() {
        // 为必填字段添加提示
        const requiredFields = document.querySelectorAll('.form-group.required input, .form-group.required select');
        requiredFields.forEach(field => {
            field.addEventListener('mouseenter', (e) => {
                if (!e.target.value) {
                    this.showTooltip(e.target, '这是必填项，请填写');
                }
            });

            field.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });

        // 为生成按钮添加提示
        const generateBtn = document.querySelector('.generate-btn');
        if (generateBtn) {
            generateBtn.addEventListener('mouseenter', () => {
                const formData = this.validateFormQuick();
                if (formData.missingFields.length > 0) {
                    this.showTooltip(generateBtn, `请先填写：${formData.missingFields.join('、')}`);
                }
            });
        }
    }

    // 显示提示
    showTooltip(element, text) {
        this.hideTooltip(); // 先隐藏其他提示

        const tooltip = document.createElement('div');
        tooltip.className = 'smart-tooltip';
        tooltip.textContent = text;

        document.body.appendChild(tooltip);

        const rect = element.getBoundingClientRect();
        tooltip.style.cssText = `
            position: fixed;
            top: ${rect.bottom + 10}px;
            left: ${rect.left + rect.width / 2}px;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 14px;
            white-space: nowrap;
            z-index: 10000;
            animation: tooltip-appear 0.3s ease-out;
            pointer-events: none;
        `;
    }

    // 隐藏提示
    hideTooltip() {
        const tooltip = document.querySelector('.smart-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }

    // 快速表单验证
    validateFormQuick() {
        const formData = {
            surname: document.getElementById('surname')?.value?.trim(),
            gender: document.querySelector('input[name="gender"]:checked')?.value,
            birthDate: document.getElementById('birthDate')?.value
        };

        const missingFields = [];
        if (!formData.surname) missingFields.push('姓氏');
        if (!formData.gender) missingFields.push('性别');
        if (!formData.birthDate) missingFields.push('出生日期');

        return { formData, missingFields };
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }

    @keyframes success-appear {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }

    @keyframes success-disappear {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }

    @keyframes tooltip-appear {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(-5px);
        }
        100% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }

    .character-counter {
        position: absolute;
        bottom: -20px;
        right: 0;
        font-size: 12px;
        color: var(--text-light);
        transition: var(--transition);
    }

    .character-counter.warning {
        color: #ef4444;
        font-weight: bold;
    }

    .form-group.focused > label {
        color: var(--primary-color);
    }

    .step-indicator {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: var(--background-secondary);
        border: 2px solid var(--border-color);
        margin-right: 8px;
        font-size: 10px;
        font-weight: bold;
        color: var(--text-light);
    }

    .radio-item.selected,
    .checkbox-item.selected {
        background: rgba(212, 175, 55, 0.1);
        border-color: var(--primary-color);
    }

    .loading-progress {
        margin-top: 20px;
        text-align: center;
    }

    .progress-bar {
        width: 100%;
        height: 4px;
        background: var(--background-secondary);
        border-radius: 2px;
        overflow: hidden;
        margin-bottom: 10px;
    }

    .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--gradient-secondary));
        transition: width 0.3s ease;
    }

    .progress-text {
        font-size: 14px;
        color: var(--text-primary);
    }
`;

document.head.appendChild(style);

// 初始化UX增强功能
window.addEventListener('DOMContentLoaded', () => {
    window.uxEnhancements = new UXEnhancements();
});

// 导出类
window.UXEnhancements = UXEnhancements;