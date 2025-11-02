/**
 * AI取名功能的用户界面集成
 */

class AIUIIntegration {
    constructor() {
        this.aiService = null;
        this.isAIEnabled = false;
        this.currentProvider = 'openai';
        this.initializeUI();
    }

    /**
     * 初始化AI界面
     */
    initializeUI() {
        this.createAISettings();
        this.bindEvents();
        this.isAIEnabled = true; // 强制启用AI（纯AI模式）
    }

    /**
     * 创建AI设置面板
     */
    createAISettings() {
        const formSection = document.querySelector('.input-section');
        if (!formSection) return;

        const aiSettingsHTML = `
            <div class="ai-settings-panel" id="aiSettingsPanel" style="display: none;">
                <div class="ai-settings-header">
                    <h3>
                        <span class="ai-icon">⚙️</span>
                        AI设置
                    </h3>
                    <button class="ai-settings-close" onclick="this.closest('.ai-settings-panel').style.display='none'">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="ai-settings-content">
                    <!-- 服务提供商选择 -->
                    <div class="ai-setting-group">
                        <label>AI服务提供商</label>
                        <select id="aiProvider" class="ai-select">
                            <option value="kimi">Kimi (月之暗面) (推荐)</option>
                            <option value="openai">OpenAI GPT</option>
                            <option value="anthropic">Anthropic Claude</option>
                            <option value="baidu">百度文心一言</option>
                        </select>
                        <div class="provider-info" id="providerInfo">
                            <span class="provider-name">OpenAI GPT</span>
                            <span class="provider-desc">创意性强，知识面广</span>
                        </div>
                    </div>

                    <!-- API密钥输入 -->
                    <div class="ai-setting-group">
                        <label>API密钥</label>
                        <div class="api-key-input">
                            <input type="password" id="apiKey" placeholder="请输入API密钥" class="ai-input">
                            <button type="button" class="toggle-password" onclick="this.previousElementSibling.type = this.previousElementSibling.type === 'password' ? 'text' : 'password'">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                        <div class="api-key-help">
                            <a href="#" id="apiKeyHelpLink" onclick="window.open('https://platform.moonshot.cn/console/api-keys', '_blank')">如何获取API密钥？</a>
                        </div>
                    </div>

                    <!-- 生成策略 -->
                    <div class="ai-setting-group">
                        <label>生成策略</label>
                        <div class="strategy-options">
                            <label class="strategy-option">
                                <input type="radio" name="strategy" value="conservative" checked>
                                <span class="strategy-name">保守策略</span>
                                <span class="strategy-desc">经典常见，安全稳妥</span>
                            </label>
                            <label class="strategy-option">
                                <input type="radio" name="strategy" value="balanced">
                                <span class="strategy-name">平衡策略</span>
                                <span class="strategy-desc">传统现代，平衡兼顾</span>
                            </label>
                            <label class="strategy-option">
                                <input type="radio" name="strategy" value="creative">
                                <span class="strategy-name">创意策略</span>
                                <span class="strategy-desc">独特新颖，追求个性</span>
                            </label>
                        </div>
                    </div>

                    <!-- 高级设置 -->
                    <div class="ai-setting-group">
                        <label class="advanced-toggle" onclick="this.nextElementSibling.classList.toggle('expanded')">
                            <span>高级设置</span>
                            <i class="fas fa-chevron-down"></i>
                        </label>
                        <div class="advanced-settings">
                            <div class="advanced-item">
                                <label>创造性程度</label>
                                <input type="range" id="temperature" min="0" max="1" step="0.1" value="0.7" class="ai-range">
                                <span class="range-value">0.7</span>
                            </div>
                            <div class="advanced-item">
                                <label>最大生成数量</label>
                                <input type="number" id="maxNames" min="6" max="20" value="12" class="ai-number">
                            </div>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="ai-settings-actions">
                        <button type="button" class="ai-btn ai-btn-secondary" onclick="this.testAIConnection()">
                            <i class="fas fa-plug"></i>
                            测试连接
                        </button>
                        <button type="button" class="ai-btn ai-btn-primary" onclick="this.saveAISettings()">
                            <i class="fas fa-save"></i>
                            保存设置
                        </button>
                    </div>
                </div>
            </div>
        `;

        formSection.insertAdjacentHTML('afterend', aiSettingsHTML);
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 服务提供商切换事件
        const aiProvider = document.getElementById('aiProvider');
        if (aiProvider) {
            aiProvider.addEventListener('change', (e) => {
                this.updateProviderInfo(e.target.value);
            });
        }

        // 滑块事件
        const temperature = document.getElementById('temperature');
        if (temperature) {
            temperature.addEventListener('input', (e) => {
                e.target.nextElementSibling.textContent = e.target.value;
            });
        }

        // 初始化时加载AI服务
        this.loadAIService();
    }

    /**
     * 加载AI服务
     */
    async loadAIService() {
        try {
            if (window.AINamingServiceFixed) {
                this.aiService = new window.AINamingServiceFixed();
                console.log('AI服务加载成功（严格风格约束版）');
            } else if (window.AINamingService) {
                this.aiService = new window.AINamingService();
                console.log('AI服务加载成功（基础版）');
            } else {
                console.error('AI服务类未找到');
                this.showMessage('AI服务加载失败，请刷新页面重试', 'error');
            }

            // 更新生成按钮文字（无论AI是否可用）
            const generateBtn = document.querySelector('.generate-btn');
            if (generateBtn) {
                generateBtn.innerHTML = `
                    <span class="btn-decoration">🤖</span>
                    AI智能取名
                    <span class="btn-decoration">✨</span>
                `;
                generateBtn.classList.add('ai-enabled');
            }
        } catch (error) {
            console.error('加载AI服务时出错:', error);
            this.showMessage('AI服务加载失败', 'error');
        }
    }

    /**
     * 更新服务提供商信息
     */
    updateProviderInfo(provider) {
        const providerInfo = document.getElementById('providerInfo');
        const helpLink = document.getElementById('apiKeyHelpLink');
        if (!providerInfo) return;

        const providers = {
            kimi: {
                name: 'Kimi (月之暗面)',
                desc: '中文理解优秀，创意表达强，响应速度快，成本效益好',
                helpUrl: 'https://platform.moonshot.cn/console/api-keys'
            },
            openai: {
                name: 'OpenAI GPT',
                desc: '创意性强，知识面广，成本中等',
                helpUrl: 'https://platform.openai.com/api-keys'
            },
            anthropic: {
                name: 'Anthropic Claude',
                desc: '安全性高，中文理解好，逻辑性强',
                helpUrl: 'https://console.anthropic.com/'
            },
            baidu: {
                name: '百度文心一言',
                desc: '中文文化理解深，成本低，国内访问快',
                helpUrl: 'https://cloud.baidu.com/product/wenxinworkshop'
            }
        };

        const info = providers[provider];
        if (info) {
            providerInfo.innerHTML = `
                <span class="provider-name">${info.name}</span>
                <span class="provider-desc">${info.desc}</span>
            `;

            // 更新帮助链接
            if (helpLink) {
                helpLink.setAttribute('onclick', `window.open('${info.helpUrl}', '_blank')`);
            }
        }
    }

    /**
     * 测试AI连接
     */
    async testAIConnection() {
        const provider = document.getElementById('aiProvider').value;
        const apiKey = document.getElementById('apiKey').value;

        if (!apiKey) {
            this.showMessage('请先输入API密钥', 'warning');
            return;
        }

        this.showMessage('正在测试连接...', 'info');

        try {
            if (!this.aiService) {
                if (window.AINamingServiceFixed) {
                    this.aiService = new window.AINamingServiceFixed();
                } else {
                    this.aiService = new window.AINamingService();
                }
            }

            // 发送测试请求
            const testParams = {
                surname: '张',
                gender: 'male',
                birthDate: '2025-01-01',
                provider,
                apiKey
            };

            const result = await this.aiService.generateNamesWithAI(testParams);

            if (result && result.length > 0) {
                this.showMessage('AI连接测试成功！', 'success');
            } else {
                this.showMessage('AI连接测试失败，请检查API密钥', 'error');
            }
        } catch (error) {
            console.error('AI连接测试失败:', error);
            this.showMessage('AI连接测试失败：' + error.message, 'error');
        }
    }

    /**
     * 保存AI设置
     */
    saveAISettings() {
        const settings = {
            provider: document.getElementById('aiProvider').value,
            apiKey: document.getElementById('apiKey').value,
            strategy: document.querySelector('input[name="strategy"]:checked').value,
            temperature: parseFloat(document.getElementById('temperature').value),
            maxNames: parseInt(document.getElementById('maxNames').value)
        };

        // 保存到本地存储
        localStorage.setItem('aiSettings', JSON.stringify(settings));

        this.showMessage('AI设置已保存', 'success');

        // 隐藏设置面板
        document.getElementById('aiSettingsPanel').style.display = 'none';
    }

    /**
     * 加载AI设置
     */
    loadAISettings() {
        const savedSettings = localStorage.getItem('aiSettings');
        if (!savedSettings) return;

        try {
            const settings = JSON.parse(savedSettings);

            document.getElementById('aiProvider').value = settings.provider || 'kimi';
            document.getElementById('apiKey').value = settings.apiKey || '';
            document.querySelector(`input[name="strategy"][value="${settings.strategy || 'conservative'}"]`).checked = true;
            document.getElementById('temperature').value = settings.temperature || 0.7;
            document.getElementById('maxNames').value = settings.maxNames || 12;

            this.updateProviderInfo(settings.provider);
        } catch (error) {
            console.error('加载AI设置失败:', error);
        }
    }

    /**
     * 集成到现有的名字生成流程
     */
    async generateNamesWithAI() {
        console.log('🎯 AI UI Integration: 开始生成名字流程...');

        if (!this.isAIEnabled || !this.aiService) {
            console.log('❌ AI功能未启用或服务未加载');
            return null;
        }

        const settings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
        console.log('⚙️ AI设置:', { ...settings, apiKey: settings.apiKey ? '***已配置***' : '未配置' });

        // 检查API密钥
        if (!settings.apiKey) {
            console.error('❌ API密钥未配置');
            this.showMessage('请先配置API密钥', 'warning');
            return null;
        }

        try {
            // 从全局namingTool获取表单数据
            const formData = window.namingTool ? window.namingTool.getFormData() : null;
            if (!formData) {
                console.error('❌ 无法获取表单数据');
                return null;
            }

            console.log('📋 表单数据:', formData);

            // 计算生辰八字和五行分析
            let elementAnalysis = null;
            if (window.namingTool) {
                const baziInfo = window.namingTool.calculateBaZi(formData.birthDate, formData.birthTime);
                elementAnalysis = window.namingTool.analyzeFiveElements(baziInfo);
                console.log('🔮 五行分析结果:', elementAnalysis);
            }

            const aiParams = {
                surname: formData.surname,
                gender: formData.gender,
                birthDate: formData.birthDate,
                birthTime: formData.birthTime,
                preferences: formData.preferences || [],
                avoidChars: formData.avoidChars || [],
                preferredChars: formData.preferredChars || [],
                provider: settings.provider || 'kimi',
                apiKey: settings.apiKey,
                strategy: settings.strategy || 'balanced',
                temperature: settings.temperature || 0.5,
                maxNames: settings.maxNames || 12,
                elementAnalysis
            };

            console.log('🚀 AI服务调用参数:', { ...aiParams, apiKey: '***隐藏***' });

            console.log('🤖 开始调用AI服务生成名字...');
            const aiNames = await this.aiService.generateNamesWithAI(aiParams);

            console.log('✅ AI生成完成，返回', aiNames?.length || 0, '个名字');
            if (aiNames && aiNames.length > 0) {
                console.log('🎯 前几个名字示例:', aiNames.slice(0, 3));
            }

            return aiNames;
        } catch (error) {
            console.error('❌ AI生成名字失败:', error);
            console.error('错误详情:', error.message);
            console.error('错误堆栈:', error.stack);
            this.showMessage('AI生成失败：' + error.message, 'error');
            return null;
        }
    }

    /**
     * 获取表单数据（复用原有逻辑）
     */
    getFormData() {
        if (window.namingTool) {
            return window.namingTool.getFormData();
        }
        return null;
    }

    /**
     * 显示加载状态
     */
    showLoading(show, message = '正在生成名字...') {
        const loadingOverlay = document.getElementById('loadingOverlay');
        const loadingText = loadingOverlay?.querySelector('p');

        if (loadingOverlay) {
            if (show) {
                if (loadingText) loadingText.textContent = message;
                loadingOverlay.style.display = 'flex';
            } else {
                loadingOverlay.style.display = 'none';
            }
        }
    }

    /**
     * 显示消息
     */
    showMessage(message, type = 'info') {
        if (window.showMessage) {
            window.showMessage(message, type);
        } else {
            console.log(`${type}: ${message}`);
        }
    }
}

// 初始化AI UI集成
document.addEventListener('DOMContentLoaded', () => {
    window.aiUI = new AIUIIntegration();
    window.aiUI.loadAISettings();

    // 确保AI功能默认启用
    window.aiUI.isAIEnabled = true;

    // 添加默认的Kimi API配置 - 优化温度参数
    const defaultSettings = {
        provider: 'kimi',
        apiKey: 'sk-btmPam7rYFJvMKKMZdGnVqGij2UPbO9ZJgho85L3RK5jQz0j',
        strategy: 'balanced',
        temperature: 0.5, // 降低温度，更稳定的输出
        maxNames: 12
    };

    // 如果没有保存的设置，使用默认设置
    if (!localStorage.getItem('aiSettings')) {
        localStorage.setItem('aiSettings', JSON.stringify(defaultSettings));
    }
});

// 导出类
window.AIUIIntegration = AIUIIntegration;